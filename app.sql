-- Pavani Pvt Limited AI v4.0 - Relational SQL Schema
CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    dept TEXT NOT NULL,
    job_type TEXT DEFAULT 'Full-time',
    location TEXT DEFAULT 'Hyderabad / Hybrid',
    experience TEXT DEFAULT '3+ Years',
    salary TEXT DEFAULT '$120,000 / year',
    description TEXT NOT NULL,
    skills TEXT NOT NULL,
    active INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS candidates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    education TEXT,
    skills TEXT,
    experience TEXT,
    resume TEXT,
    job_id INTEGER NOT NULL,
    match_score INTEGER DEFAULT 80,
    stage TEXT DEFAULT 'Registered',
    status TEXT DEFAULT 'Active',
    assign_score INTEGER DEFAULT 0,
    tech_score INTEGER DEFAULT 0,
    hr_score INTEGER DEFAULT 0,
    overall_score INTEGER DEFAULT 0,
    recommendation TEXT DEFAULT 'Pending',
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS interviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    candidate_id INTEGER NOT NULL,
    round_type TEXT NOT NULL,
    scheduled_datetime TEXT NOT NULL,
    google_meet_link TEXT NOT NULL,
    portal_page TEXT NOT NULL,
    access_token TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'Scheduled',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS interview_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject TEXT NOT NULL,
    question_text TEXT NOT NULL,
    expected_answer TEXT NOT NULL,
    image_url TEXT,
    image_caption TEXT
);

CREATE TABLE IF NOT EXISTS interview_responses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    interview_id INTEGER,
    candidate_id INTEGER NOT NULL,
    round_type TEXT NOT NULL,
    question_text TEXT NOT NULL,
    expected_answer TEXT NOT NULL,
    image_url TEXT,
    candidate_transcript TEXT NOT NULL,
    ai_score INTEGER DEFAULT 0,
    ai_feedback TEXT,
    strengths TEXT,
    weaknesses TEXT,
    suggestions TEXT,
    communication INTEGER DEFAULT 0,
    confidence INTEGER DEFAULT 0,
    relevance INTEGER DEFAULT 0,
    problem_solving INTEGER DEFAULT 0,
    professionalism INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);