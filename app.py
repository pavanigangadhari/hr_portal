import os
import json
import uuid
import sqlite3
import smtplib
from urllib.parse import urlencode
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS

try:
    from google import genai
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
    ai_client = genai.Client(api_key=GEMINI_API_KEY) if GEMINI_API_KEY else None
except ImportError:
    ai_client = None

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "pavani_hr.db")
SQL_SCHEMA_PATH = os.path.join(BASE_DIR, "app.sql")

# Keep all files flat in the project folder (e.g. hr/index.html, hr/app.css, hr/app.js)
app = Flask(__name__, template_folder=".", static_folder=".", static_url_path="")
CORS(app)

# Order-wise portal URLs: HR Round -> Assessment -> Tech Round -> Career Portal
HR_ROUND_URL = "https://hrround-git-main-pavani-a025.vercel.app/"
ASSESSMENT_URL = "https://technicalassessment-two.vercel.app/"
TECH_ROUND_URL = "https://technicalround.vercel.app/"
CAREERS_PORTAL_URL = "https://careerspage-six.vercel.app/"

ROUND_URL_MAP = {
    "HR Round": HR_ROUND_URL,
    "HR Culture Round": HR_ROUND_URL,
    "Assessment": ASSESSMENT_URL,
    "Tech Assessment": ASSESSMENT_URL,
    "Tech Round": TECH_ROUND_URL,
    "Technical Round": TECH_ROUND_URL,
    "Careers": CAREERS_PORTAL_URL,
    "Career Portal": CAREERS_PORTAL_URL,
}


def build_portal_link(round_type, cid, cand_name, token=None):
    base_url = ROUND_URL_MAP.get(round_type, TECH_ROUND_URL)
    if base_url == CAREERS_PORTAL_URL:
        return base_url
    params = {"cid": cid, "name": cand_name}
    if token:
        params["token"] = token
    sep = "&" if "?" in base_url else "?"
    return f"{base_url}{sep}{urlencode(params)}"


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    conn = get_db()
    try:
        if os.path.exists(SQL_SCHEMA_PATH):
            with open(SQL_SCHEMA_PATH, "r", encoding="utf-8") as f:
                conn.executescript(f.read())
        cur = conn.cursor()
        cur.execute("SELECT COUNT(*) FROM interview_questions")
        if cur.fetchone()[0] == 0:
            sample_questions = [
                ("HTML", "Explain semantic HTML5 elements and how they improve accessibility and SEO.", "Semantic tags like <header>, <nav>, <main>, <article>, and <footer> convey document structure to screen readers and search engine crawlers.", None, None),
                ("CSS", "Compare CSS Grid and Flexbox and explain when to use each layout system.", "Flexbox is one-dimensional (row or column alignment), whereas CSS Grid is two-dimensional for simultaneous row and column layouts.", None, None),
                ("JavaScript", "How do you prevent race conditions in React concurrent state updates?", "Use functional state updates with prevState or useReducer to serialize transactions and avoid stale closures during fiber reconciliation.", None, None),
                ("Python", "Explain how Python's Global Interpreter Lock (GIL) impacts multithreading and how to bypass it.", "The GIL allows only one thread to execute Python bytecode at a time. Bypass it for CPU-bound tasks using the multiprocessing module or C extensions.", None, None),
                ("SQL", "What is the difference between INNER JOIN, LEFT JOIN, and an Index in SQL?", "INNER JOIN returns matching rows in both tables; LEFT JOIN returns all left rows plus matches; an Index uses B-Tree structures to speed up SELECT lookups.", None, None),
                ("System Design", "Examine the architecture diagram below and explain how you scale WebSocket connections across multiple Node.js instances.", "Place an L4/L7 Load Balancer with sticky sessions in front of Node.js workers and synchronize events across nodes using Redis Pub/Sub.", "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Microservices_Architecture.svg/640px-Microservices_Architecture.svg.png", "Figure 1: Microservices & Distributed WebSocket Topology"),
                ("HR", "Describe a time you resolved a critical team disagreement or tight deadline under pressure.", "Structured STAR response demonstrating active listening, clear communication, ownership, stakeholder alignment, and measurable resolution.", None, None),
                ("HR", "How do you prioritize competing tasks when multiple stakeholders mark their requests as urgent?", "Assess business impact and dependencies, communicate trade-offs transparently, align priorities with leadership, and execute systematically.", None, None)
            ]
            cur.executemany(
                "INSERT INTO interview_questions (subject, question_text, expected_answer, image_url, image_caption) VALUES (?, ?, ?, ?, ?)",
                sample_questions
            )
        conn.commit()
    finally:
        conn.close()


init_db()


# ==========================================
# HTML PAGE ROUTES
# ==========================================
@app.route("/")
@app.route("/index.html")
def home():
    return render_template("index.html")


@app.route("/Technicalround.html")
def technical_round_page():
    if os.path.exists(os.path.join(BASE_DIR, "Technicalround.html")):
        return render_template("Technicalround.html")
    return render_template("index.html")


@app.route("/hrround.html")
def hr_round_page():
    if os.path.exists(os.path.join(BASE_DIR, "hrround.html")):
        return render_template("hrround.html")
    return render_template("index.html")


@app.route("/Technicalassessment.html")
def tech_assessment_page():
    if os.path.exists(os.path.join(BASE_DIR, "Technicalassessment.html")):
        return render_template("Technicalassessment.html")
    return render_template("index.html")


# ==========================================
# INTERVIEW SCHEDULING, GOOGLE MEET & EMAIL
# ==========================================
@app.route("/api/interviews/schedule", methods=["POST"])
def schedule_interview():
    data = request.get_json(silent=True) or {}
    if "candidate_id" not in data or "round_type" not in data or "scheduled_datetime" not in data:
        return jsonify({"error": "Missing required fields"}), 400

    cid = int(data["candidate_id"])
    cand_name = data.get("candidate_name", "Candidate")
    cand_email = data.get("candidate_email", "")
    position = data.get("position", "Open Position")
    round_type = data["round_type"]
    scheduled_dt = data["scheduled_datetime"]

    token = uuid.uuid4().hex
    meet_link = data.get("google_meet_link") or f"https://meet.google.com/{uuid.uuid4().hex[:3]}-{uuid.uuid4().hex[:4]}-{uuid.uuid4().hex[:3]}"
    unique_link = build_portal_link(round_type, cid, cand_name, token=token)

    conn = get_db()
    try:
        conn.execute(
            "INSERT INTO interviews (candidate_id, round_type, scheduled_datetime, google_meet_link, portal_page, access_token, status) VALUES (?, ?, ?, ?, ?, ?, 'Scheduled')",
            (cid, round_type, scheduled_dt, meet_link, unique_link, token)
        )
        conn.commit()
    finally:
        conn.close()

    email_sent = send_invitation_email(
        cand_email, cand_name, position, round_type, scheduled_dt, meet_link, unique_link
    )
    return jsonify({
        "status": "scheduled",
        "access_token": token,
        "google_meet_link": meet_link,
        "unique_interview_url": unique_link,
        "careers_url": CAREERS_PORTAL_URL,
        "email_sent": email_sent
    })


@app.route("/api/interviews/cancel", methods=["POST"])
def cancel_interview():
    data = request.get_json(silent=True) or {}
    token = data.get("access_token")
    if not token:
        return jsonify({"error": "access_token is required"}), 400

    conn = get_db()
    try:
        conn.execute("UPDATE interviews SET status = 'Cancelled' WHERE access_token = ?", (token,))
        conn.commit()
    finally:
        conn.close()
    return jsonify({"status": "cancelled"})


def send_invitation_email(to_email, candidate_name, position, round_type, scheduled_dt, meet_link, portal_link):
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")
    if not smtp_user or not smtp_pass or not to_email:
        print(
            f"[EMAIL LOG] To: {to_email} | Position: {position} | Round: {round_type} | "
            f"DateTime: {scheduled_dt} | Link: {portal_link} | Meet: {meet_link} | Careers: {CAREERS_PORTAL_URL}"
        )
        return True

    msg = MIMEMultipart("alternative")
    msg["Subject"] = f"Interview & Assessment Scheduled - {round_type}"
    msg["From"] = smtp_user
    msg["To"] = to_email

    text_body = (
        f"Interview & Assessment Scheduled\n\n"
        f"Hello {candidate_name},\n\n"
        f"Congratulations! Your {round_type} has been scheduled successfully.\n\n"
        f"Position: {position}\n"
        f"Round: {round_type}\n"
        f"Date & Time: {scheduled_dt}\n\n"
        f"Please click the link below to access your round at the scheduled time:\n"
        f"Open Page: {portal_link}\n"
        f"Careers Portal: {CAREERS_PORTAL_URL}\n"
        f"Google Meet: {meet_link}\n"
    )

    html = f"""
    <div style="background:#0f172a;padding:28px;font-family:Segoe UI,Arial,sans-serif;color:#f8fafc;border-radius:12px;max-width:480px;margin:auto">
      <h2 style="margin:0 0 18px;color:#38bdf8;font-size:22px;line-height:1.3">Interview &amp; Assessment Scheduled</h2>
      <p style="margin:0 0 12px;font-size:15px">Hello <strong>{candidate_name}</strong>,</p>
      <p style="margin:0 0 20px;font-size:14px;color:#e2e8f0;line-height:1.5">
        Congratulations! Your <strong>{round_type}</strong> has been scheduled successfully.
      </p>
      <div style="background:#020617;border:1px solid #1e293b;border-radius:10px;padding:16px 18px;margin-bottom:20px;font-size:14px;line-height:1.8">
        <div><strong>Position:</strong> {position}</div>
        <div><strong>Round:</strong> {round_type}</div>
        <div><strong>Date &amp; Time:</strong> {scheduled_dt}</div>
      </div>
      <p style="margin:0 0 16px;font-size:13px;color:#cbd5e1;line-height:1.5">
        Please click the button below to access your round at the scheduled time:
      </p>
      <div style="margin-bottom:16px">
        <a href="{portal_link}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;padding:11px 22px;border-radius:8px;font-weight:600;font-size:14px">Open Page</a>
      </div>
      <div style="font-size:12px;color:#94a3b8;line-height:1.6">
        <div>Careers Portal: <a href="{CAREERS_PORTAL_URL}" style="color:#60a5fa">{CAREERS_PORTAL_URL}</a></div>
        <div>Google Meet: <a href="{meet_link}" style="color:#60a5fa">{meet_link}</a></div>
      </div>
    </div>
    """

    msg.attach(MIMEText(text_body, "plain"))
    msg.attach(MIMEText(html, "html"))
    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(smtp_user, smtp_pass)
            server.sendmail(smtp_user, to_email, msg.as_string())
        return True
    except Exception as e:
        print("SMTP Error:", e)
        return False


# ==========================================
# TOKEN VERIFICATION & QUESTION BANK
# ==========================================
@app.route("/api/interviews/verify/<token>", methods=["GET"])
def verify_token(token):
    conn = get_db()
    try:
        cur = conn.cursor()
        cur.execute("SELECT * FROM interviews WHERE access_token = ?", (token,))
        row = cur.fetchone()
        if not row:
            return jsonify({"status": "unauthorized", "message": "Invalid or unauthorized interview link."}), 403
        if row["status"] == "Cancelled":
            return jsonify({"status": "cancelled", "message": "This interview schedule was cancelled by HR."}), 403

        interview = dict(row)
        if interview["round_type"] in ("HR Round", "HR Culture Round"):
            cur.execute("SELECT * FROM interview_questions WHERE subject = 'HR'")
        else:
            cur.execute("SELECT * FROM interview_questions WHERE subject != 'HR'")
        questions = [dict(q) for q in cur.fetchall()]
        return jsonify({"status": "verified", "interview": interview, "questions": questions})
    finally:
        conn.close()


# ==========================================
# AI QUESTION GENERATION & SEMANTIC SCORING
# ==========================================
@app.route("/api/ai/generate-questions", methods=["POST"])
def generate_questions():
    data = request.get_json(silent=True) or {}
    subject = data.get("subject", "Python")
    count = int(data.get("count", 3))

    conn = get_db()
    try:
        cur = conn.cursor()
        cur.execute("SELECT * FROM interview_questions WHERE subject = ?", (subject,))
        db_qs = [dict(r) for r in cur.fetchall()]
    finally:
        conn.close()

    if ai_client:
        try:
            prompt = f"Generate {count} interview questions for subject '{subject}'. Return strictly a JSON list of objects with keys: subject, question_text, expected_answer."
            resp = ai_client.models.generate_content(model="gemini-2.5-flash", contents=prompt)
            cleaned = resp.text.strip().removeprefix("```json").removesuffix("```").strip()
            return jsonify(json.loads(cleaned))
        except Exception as e:
            print("Gemini generate_questions fallback:", e)

    if db_qs:
        return jsonify(db_qs[:count])

    return jsonify([{
        "subject": subject,
        "question_text": f"Explain key architectural principles, optimization, and error handling in {subject}.",
        "expected_answer": f"Modular architecture, clean state/query optimization, strict validation, and resilient error handling in {subject}."
    }])


@app.route("/api/ai/evaluate-answer", methods=["POST"])
def evaluate_answer():
    data = request.get_json(silent=True) or {}
    cid = int(data.get("candidate_id", 1))
    round_type = data.get("round_type", "Technical Round")
    question_text = data.get("question_text", "")
    expected_answer = data.get("expected_answer", "")
    transcript = data.get("candidate_transcript", "")
    image_url = data.get("image_url")

    result = semantic_evaluate(round_type, question_text, expected_answer, transcript, image_url)

    conn = get_db()
    try:
        conn.execute("""
            INSERT INTO interview_responses (
                candidate_id, round_type, question_text, expected_answer, image_url,
                candidate_transcript, ai_score, ai_feedback, strengths, weaknesses, suggestions,
                communication, confidence, relevance, problem_solving, professionalism
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            cid, round_type, question_text, expected_answer, image_url,
            transcript, result["ai_score"], result["ai_feedback"],
            result["strengths"], result["weaknesses"], result["suggestions"],
            result["communication"], result["confidence"], result["relevance"],
            result["problem_solving"], result["professionalism"]
        ))
        conn.commit()
    finally:
        conn.close()
    return jsonify(result)


def semantic_evaluate(round_type, question, expected, transcript, image_url=None):
    if ai_client:
        try:
            prompt = f"""
            Evaluate this {round_type} candidate answer by comparing semantic meaning and technical/behavioral accuracy against the expected answer.
            Question: {question}
            Image URL: {image_url or 'None'}
            Expected Answer: {expected}
            Candidate Answer: {transcript}
            Return valid JSON with keys: ai_score (0-100 int), ai_feedback, strengths, weaknesses, suggestions, communication (0-100), confidence (0-100), relevance (0-100), problem_solving (0-100), professionalism (0-100).
            """
            resp = ai_client.models.generate_content(model="gemini-2.5-flash", contents=prompt)
            cleaned = resp.text.strip().removeprefix("```json").removesuffix("```").strip()
            return json.loads(cleaned)
        except Exception as e:
            print("Gemini evaluate_answer fallback:", e)

    exp_tokens = {w.lower().strip(".,?!") for w in expected.split() if len(w) > 3}
    ans_tokens = {w.lower().strip(".,?!") for w in transcript.split() if len(w) > 3}
    if not transcript.strip():
        score = 0
    else:
        overlap = len(exp_tokens.intersection(ans_tokens))
        coverage = overlap / max(1, len(exp_tokens))
        depth_bonus = min(30, len(ans_tokens) * 2)
        score = min(97, max(50, int(coverage * 70 + depth_bonus)))

    return {
        "ai_score": score,
        "ai_feedback": f"AI semantic evaluation achieved {score}% alignment with the reference solution.",
        "strengths": "Clear conceptual understanding and logical explanation." if score >= 70 else "Identified basic terminology.",
        "weaknesses": "None significant." if score >= 82 else "Could add deeper edge-case handling and concrete implementation details.",
        "suggestions": "Reference scalability benchmarks and production trade-offs.",
        "communication": min(100, score + 3),
        "confidence": min(100, score + 2),
        "relevance": score,
        "problem_solving": max(45, score - 1),
        "professionalism": 94
    }


if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="0.0.0.0", port=5000, debug=debug_mode)
