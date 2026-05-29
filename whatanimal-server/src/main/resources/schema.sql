CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    scores TEXT,
    lmh TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    ip_hash TEXT
);

CREATE INDEX IF NOT EXISTS idx_submissions_type ON submissions(type);
CREATE INDEX IF NOT EXISTS idx_submissions_created ON submissions(created_at);
CREATE INDEX IF NOT EXISTS idx_submissions_ip ON submissions(ip_hash);

CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY,
    question_text TEXT NOT NULL,
    options TEXT NOT NULL,
    is_hidden INTEGER DEFAULT 0,
    trigger_condition TEXT,
    sort_order INTEGER DEFAULT 0
);
