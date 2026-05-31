-- USERS TABLE
CREATE TABLE IF NOT EXISTS users(
    user_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,

    password TEXT NOT NULL,

    role VARCHAR(20)
    CHECK(role IN ('mentor', 'mentee', 'coordinator'))
    NOT NULL
);


-- MENTEE TABLE
CREATE TABLE IF NOT EXISTS mentee(
    user_id INT PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    semester INT NOT NULL,
    department VARCHAR(100) NOT NULL,
    interests TEXT,

    FOREIGN KEY(user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE
);


-- MENTOR TABLE
CREATE TABLE IF NOT EXISTS mentor(
    user_id INT PRIMARY KEY,
    employee_id VARCHAR(20) UNIQUE NOT NULL,
    department VARCHAR(100) NOT NULL,
    expertise_area VARCHAR(100),

    FOREIGN KEY(user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE
);


-- COORDINATOR TABLE
CREATE TABLE IF NOT EXISTS coordinator(
    user_id INT PRIMARY KEY,
    employee_id VARCHAR(30) UNIQUE NOT NULL,
    designation VARCHAR(50) NOT NULL,
    department VARCHAR(50) NOT NULL,

    FOREIGN KEY(user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE
);


-- PAIRING TABLE
CREATE TABLE IF NOT EXISTS pairing(

    pairing_id SERIAL PRIMARY KEY,
    mentor_id INT NOT NULL,
    mentee_id INT UNIQUE NOT NULL,
    assigned_by INT NOT NULL,
    assigned_date DATE NOT NULL,

    FOREIGN KEY(mentor_id)
    REFERENCES mentor(user_id)
    ON DELETE CASCADE,

    FOREIGN KEY(mentee_id)
    REFERENCES mentee(user_id)
    ON DELETE CASCADE,

    FOREIGN KEY(assigned_by)
    REFERENCES coordinator(user_id)
    ON DELETE CASCADE
);


-- MEETING TABLE
CREATE TABLE IF NOT EXISTS meeting(
    meeting_id SERIAL PRIMARY KEY,
    pairing_id INT NOT NULL,
    meeting_date DATE NOT NULL,
    meeting_time TIME NOT NULL,
    venue VARCHAR(50),

    FOREIGN KEY(pairing_id)
    REFERENCES pairing(pairing_id)
    ON DELETE CASCADE
);


-- MEETING LOG TABLE
CREATE TABLE IF NOT EXISTS meeting_log(
    log_id SERIAL PRIMARY KEY,
    meeting_id INT UNIQUE NOT NULL,
    discussion_points TEXT NOT NULL,
    feedback TEXT,

    FOREIGN KEY(meeting_id)
    REFERENCES meeting(meeting_id)
    ON DELETE CASCADE
);


-- REPORT TABLE
CREATE TABLE IF NOT EXISTS report(
    report_id SERIAL PRIMARY KEY,
    pairing_id INT NOT NULL,

    type VARCHAR(20)
    CHECK(type IN ('progress', 'problem'))
    NOT NULL, 

    severity VARCHAR(20)
    CHECK(severity IN ('low', 'medium', 'high')),

    FOREIGN KEY(pairing_id)
    REFERENCES pairing(pairing_id)
    ON DELETE CASCADE
);

-- MESSAGES TABLE
CREATE TABLE IF NOT EXISTS messages(
    message_id SERIAL PRIMARY KEY,
    pairing_id INT NOT NULL,
    sender_id INT NOT NULL,
    message_text TEXT NOT NULL,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(pairing_id)
    REFERENCES pairing(pairing_id)
    ON DELETE CASCADE,

    FOREIGN KEY(sender_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE
);

-- NOTIFICATION TABLE
CREATE TABLE IF NOT EXISTS notification(
    notification_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    message VARCHAR(255) NOT NULL,
    type VARCHAR(50),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE
);