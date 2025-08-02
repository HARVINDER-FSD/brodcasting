-- Create database schema for ClassroomWatch Pro

-- Classrooms table
CREATE TABLE IF NOT EXISTS classrooms (
    id VARCHAR(20) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    status ENUM('online', 'offline', 'recording') DEFAULT 'offline',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    admin_id VARCHAR(50),
    qr_code_url VARCHAR(500)
);

-- Recordings table
CREATE TABLE IF NOT EXISTS recordings (
    id VARCHAR(50) PRIMARY KEY,
    classroom_id VARCHAR(20) NOT NULL,
    filename VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    duration_seconds INT NOT NULL,
    thumbnail_url VARCHAR(500),
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    uploaded_at TIMESTAMP,
    status ENUM('recording', 'uploading', 'completed', 'failed') DEFAULT 'recording',
    FOREIGN KEY (classroom_id) REFERENCES classrooms(id) ON DELETE CASCADE
);

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'supervisor') DEFAULT 'supervisor',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP
);

-- Live sessions table (for tracking active monitoring sessions)
CREATE TABLE IF NOT EXISTS live_sessions (
    id VARCHAR(50) PRIMARY KEY,
    classroom_id VARCHAR(20) NOT NULL,
    admin_id VARCHAR(50) NOT NULL,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ended_at TIMESTAMP NULL,
    session_type ENUM('monitoring', 'recording') DEFAULT 'monitoring',
    FOREIGN KEY (classroom_id) REFERENCES classrooms(id) ON DELETE CASCADE,
    FOREIGN KEY (admin_id) REFERENCES admin_users(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_recordings_classroom_id ON recordings(classroom_id);
CREATE INDEX idx_recordings_recorded_at ON recordings(recorded_at);
CREATE INDEX idx_live_sessions_classroom_id ON live_sessions(classroom_id);
CREATE INDEX idx_live_sessions_admin_id ON live_sessions(admin_id);
