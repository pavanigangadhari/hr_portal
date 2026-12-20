import os
import uuid
import sqlite3
import smtplib
from urllib.parse import urlencode
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "pavani_hr.db")
SQL_SCHEMA_PATH = os.path.join(BASE_DIR, "app.sql")

app = Flask(__name__, template_folder=".", static_folder=".", static_url_path="")
CORS(app, resources={r"/api/*": {"origins": "*"}})

HR_ROUND_URL = "https://hrround-git-main-pavani-a025.vercel.app/"
ASSESSMENT_URL = "https://technicalassessment-two.vercel.app/"
TECH_ROUND_URL = "https://technicalround.vercel.app/"
CAREERS_PORTAL_URL = "https://careerspage-six.vercel.app/"

ROUND_URL_MAP = {
    "HR Round": HR_ROUND_URL,
    "Assessment": ASSESSMENT_URL,
    "Tech Round": TECH_ROUND_URL,
    "Careers": CAREERS_PORTAL_URL,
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
        conn.commit()
    finally:
        conn.close()


init_db()


@app.route("/")
@app.route("/index.html")
def home():
    return render_template("index.html")


@app.route("/api/jobs", methods=["GET", "POST"])
def jobs_endpoint():
    conn = get_db()
    try:
        if request.method == "POST":
            data = request.get_json(silent=True) or {}
            job_id = data.get("id")
            active = 1 if data.get("active", True) else 0
            title = (data.get("title") or "").strip()
            dept = (data.get("dept") or "IT").strip()
            job_type = (data.get("job_type") or data.get("type") or "Full-time").strip()
            location = (data.get("location") or "Hyderabad").strip()
            experience = (data.get("experience") or "3+ Years").strip()
            salary = (data.get("salary") or "$120,000 / year").strip()
            description = (data.get("description") or data.get("desc") or "").strip()
            skills = (data.get("skills") or "").strip()
            if job_id and conn.execute("SELECT id FROM jobs WHERE id = ?", (job_id,)).fetchone():
                conn.execute(
                    "UPDATE jobs SET title=?, dept=?, job_type=?, location=?, experience=?, salary=?, description=?, skills=?, active=? WHERE id=?",
                    (title, dept, job_type, location, experience, salary, description, skills, active, job_id),
                )
            else:
                cur = conn.execute(
                    "INSERT INTO jobs (title, dept, job_type, location, experience, salary, description, skills, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    (title, dept, job_type, location, experience, salary, description, skills, active),
                )
                job_id = cur.lastrowid
            conn.commit()
            return jsonify({"status": "saved", "id": job_id})
        rows = [dict(r) for r in conn.execute("SELECT * FROM jobs ORDER BY id DESC").fetchall()]
        return jsonify({"jobs": rows})
    finally:
        conn.close()


@app.route("/api/candidates", methods=["GET", "POST"])
def candidates_endpoint():
    conn = get_db()
    try:
        if request.method == "POST":
            data = request.get_json(silent=True) or {}
            cur = conn.execute(
                """
                INSERT INTO candidates (name, email, phone, education, skills, experience, resume, job_id, match_score, stage, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    data.get("name", ""), data.get("email", ""), data.get("phone", ""),
                    data.get("education", ""), data.get("skills", ""), data.get("experience", ""),
                    data.get("resume", "Resume.pdf"), int(data.get("jobId", 1)),
                    int(data.get("match", 80)), data.get("stage", "Registered"), data.get("status", "Active"),
                ),
            )
            conn.commit()
            return jsonify({"status": "created", "id": cur.lastrowid})
        rows = [dict(r) for r in conn.execute("SELECT * FROM candidates ORDER BY id DESC").fetchall()]
        return jsonify({"candidates": rows})
    finally:
        conn.close()


@app.route("/api/careers/sync", methods=["GET"])
def sync_careers_portal():
    conn = get_db()
    try:
        rows = [dict(r) for r in conn.execute("SELECT * FROM jobs WHERE active = 1 ORDER BY id DESC").fetchall()]
        return jsonify({"source": CAREERS_PORTAL_URL, "jobs": rows})
    finally:
        conn.close()


@app.route("/api/careers/applications", methods=["GET", "POST"])
def careers_applications():
    conn = get_db()
    try:
        if request.method == "POST":
            data = request.get_json(silent=True) or {}
            items = data.get("applications") if isinstance(data.get("applications"), list) else [data]
            inserted = 0
            for item in items:
                name = (item.get("name") or "").strip()
                email = (item.get("email") or "").strip()
                if not name or not email:
                    continue
                job_id = item.get("jobId") or item.get("job_id") or 1
                conn.execute(
                    """
                    INSERT INTO candidates (name, email, phone, education, skills, experience, resume, job_id, match_score, stage, status)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', 'Active')
                    """,
                    (
                        name, email, item.get("phone", ""), item.get("education", ""),
                        item.get("skills", ""), item.get("experience", ""), item.get("resume", "Resume.pdf"),
                        int(job_id), int(item.get("match", item.get("match_score", 80))),
                    ),
                )
                inserted += 1
            conn.commit()
            return jsonify({"status": "imported", "count": inserted})

        rows = [
            dict(r)
            for r in conn.execute(
                "SELECT c.*, j.title AS position FROM candidates c LEFT JOIN jobs j ON j.id = c.job_id ORDER BY c.id DESC"
            ).fetchall()
        ]
        return jsonify({"source": CAREERS_PORTAL_URL, "applications": rows})
    finally:
        conn.close()


@app.route("/api/interviews/schedule", methods=["POST"])
def schedule_interview():
    data = request.get_json(silent=True) or {}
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
            (cid, round_type, scheduled_dt, meet_link, unique_link, token),
        )
        conn.commit()
    finally:
        conn.close()

    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")
    if smtp_user and smtp_pass and cand_email:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"Interview Scheduled - {round_type}"
        msg["From"] = smtp_user
        msg["To"] = cand_email
        msg.attach(MIMEText(f"Hello {cand_name}, your {round_type} for {position} is scheduled for {scheduled_dt}. Link: {unique_link} Meet: {meet_link}", "plain"))
        try:
            with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
                server.login(smtp_user, smtp_pass)
                server.sendmail(smtp_user, cand_email, msg.as_string())
        except Exception as e:
            print("SMTP Error:", e)

    return jsonify({"status": "scheduled", "access_token": token, "google_meet_link": meet_link, "unique_interview_url": unique_link})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=os.getenv("FLASK_DEBUG", "false").lower() == "true")
