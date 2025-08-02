-- Create comprehensive database schema for Live Classroom Monitoring System

-- Devices table for managing connected mobile devices
CREATE TABLE IF NOT EXISTS devices (
    id VARCHAR(20) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    mobile_number VARCHAR(20) NOT NULL,
    status ENUM('live', 'recording', 'offline') DEFAULT 'offline',
    stream_quality VARCHAR(10) DEFAULT '720p',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    qr_code_data TEXT,
    stream_url VARCHAR(500),
    current_viewers INT DEFAULT 0
);

-- Recordings table for storing video recordings metadata
CREATE TABLE IF NOT EXISTS recordings (
    id VARCHAR(50) PRIMARY KEY,
    device_id VARCHAR(20) NOT NULL,
    device_name VARCHAR(255) NOT NULL,
    filename VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    duration_seconds INT NOT NULL,
    duration_formatted VARCHAR(20),
    thumbnail_url VARCHAR(500),
    category VARCHAR(100) DEFAULT 'General',
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    uploaded_at TIMESTAMP,
    status ENUM('recording', 'uploading', 'completed', 'failed') DEFAULT 'recording',
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE
);

-- Live sessions table for tracking active streaming sessions
CREATE TABLE IF NOT EXISTS live_sessions (
    id VARCHAR(50) PRIMARY KEY,
    device_id VARCHAR(20) NOT NULL,
    session_type ENUM('streaming', 'recording', 'monitoring') DEFAULT 'streaming',
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ended_at TIMESTAMP NULL,
    viewer_count INT DEFAULT 0,
    stream_quality VARCHAR(10) DEFAULT '720p',
    total_duration_seconds INT DEFAULT 0,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE
);

-- Stream viewers table for tracking who is watching which streams
CREATE TABLE IF NOT EXISTS stream_viewers (
    id VARCHAR(50) PRIMARY KEY,
    session_id VARCHAR(50) NOT NULL,
    viewer_ip VARCHAR(45),
    user_agent TEXT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    left_at TIMESTAMP NULL,
    FOREIGN KEY (session_id) REFERENCES live_sessions(id) ON DELETE CASCADE
);

-- Device connections table for managing persistent connections
CREATE TABLE IF NOT EXISTS device_connections (
    id VARCHAR(50) PRIMARY KEY,
    device_id VARCHAR(20) NOT NULL,
    connection_token VARCHAR(100) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_used TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE
);

-- System logs table for monitoring and debugging
CREATE TABLE IF NOT EXISTS system_logs (
    id VARCHAR(50) PRIMARY KEY,
    device_id VARCHAR(20),
    log_level ENUM('info', 'warning', 'error', 'debug') DEFAULT 'info',
    message TEXT NOT NULL,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE SET NULL
);

-- Create indexes for better performance
CREATE INDEX idx_devices_status ON devices(status);
CREATE INDEX idx_devices_last_seen ON devices(last_seen);
CREATE INDEX idx_recordings_device_id ON recordings(device_id);
CREATE INDEX idx_recordings_recorded_at ON recordings(recorded_at);
CREATE INDEX idx_recordings_category ON recordings(category);
CREATE INDEX idx_live_sessions_device_id ON live_sessions(device_id);
CREATE INDEX idx_live_sessions_started_at ON live_sessions(started_at);
CREATE INDEX idx_stream_viewers_session_id ON stream_viewers(session_id);
CREATE INDEX idx_device_connections_device_id ON device_connections(device_id);
CREATE INDEX idx_device_connections_token ON device_connections(connection_token);
CREATE INDEX idx_system_logs_device_id ON system_logs(device_id);
CREATE INDEX idx_system_logs_created_at ON system_logs(created_at);
