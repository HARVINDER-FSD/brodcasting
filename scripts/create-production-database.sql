-- Production database schema for Live Classroom Monitoring System
-- Remove all demo data and create clean production tables

-- Drop existing tables if they exist
DROP TABLE IF EXISTS system_logs;
DROP TABLE IF EXISTS stream_viewers;
DROP TABLE IF EXISTS device_connections;
DROP TABLE IF EXISTS live_sessions;
DROP TABLE IF EXISTS recordings;
DROP TABLE IF EXISTS devices;

-- Devices table for managing connected mobile devices
CREATE TABLE devices (
    id VARCHAR(20) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    mobile_number VARCHAR(20) NOT NULL UNIQUE,
    status ENUM('live', 'recording', 'offline') DEFAULT 'offline',
    stream_quality VARCHAR(10) DEFAULT '720p',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    connected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    qr_code_data TEXT,
    stream_url VARCHAR(500),
    current_viewers INT DEFAULT 0,
    recording_count INT DEFAULT 0,
    total_recording_time INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    
    INDEX idx_status (status),
    INDEX idx_mobile_number (mobile_number),
    INDEX idx_last_seen (last_seen),
    INDEX idx_is_active (is_active)
);

-- Recordings table for storing video recordings metadata
CREATE TABLE recordings (
    id VARCHAR(50) PRIMARY KEY,
    device_id VARCHAR(20) NOT NULL,
    device_name VARCHAR(255) NOT NULL,
    filename VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    duration_seconds INT DEFAULT 0,
    duration_formatted VARCHAR(20) DEFAULT '00:00',
    thumbnail_url VARCHAR(500),
    category VARCHAR(100) DEFAULT 'General',
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    uploaded_at TIMESTAMP NULL,
    processed_at TIMESTAMP NULL,
    status ENUM('recording', 'uploading', 'processing', 'completed', 'failed') DEFAULT 'recording',
    quality VARCHAR(10) DEFAULT '720p',
    has_audio BOOLEAN DEFAULT TRUE,
    file_format VARCHAR(10) DEFAULT 'webm',
    
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    INDEX idx_device_id (device_id),
    INDEX idx_recorded_at (recorded_at),
    INDEX idx_category (category),
    INDEX idx_status (status)
);

-- Live sessions table for tracking active streaming sessions
CREATE TABLE live_sessions (
    id VARCHAR(50) PRIMARY KEY,
    device_id VARCHAR(20) NOT NULL,
    session_type ENUM('streaming', 'recording', 'monitoring') DEFAULT 'streaming',
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ended_at TIMESTAMP NULL,
    viewer_count INT DEFAULT 0,
    max_viewers INT DEFAULT 0,
    stream_quality VARCHAR(10) DEFAULT '720p',
    total_duration_seconds INT DEFAULT 0,
    bytes_streamed BIGINT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    INDEX idx_device_id (device_id),
    INDEX idx_started_at (started_at),
    INDEX idx_is_active (is_active)
);

-- Stream viewers table for tracking who is watching which streams
CREATE TABLE stream_viewers (
    id VARCHAR(50) PRIMARY KEY,
    session_id VARCHAR(50) NOT NULL,
    viewer_ip VARCHAR(45),
    user_agent TEXT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    left_at TIMESTAMP NULL,
    watch_duration_seconds INT DEFAULT 0,
    
    FOREIGN KEY (session_id) REFERENCES live_sessions(id) ON DELETE CASCADE,
    INDEX idx_session_id (session_id),
    INDEX idx_joined_at (joined_at)
);

-- Device connections table for managing persistent connections
CREATE TABLE device_connections (
    id VARCHAR(50) PRIMARY KEY,
    device_id VARCHAR(20) NOT NULL,
    connection_token VARCHAR(100) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_used TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    connection_count INT DEFAULT 1,
    
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    INDEX idx_device_id (device_id),
    INDEX idx_connection_token (connection_token),
    INDEX idx_is_active (is_active),
    INDEX idx_expires_at (expires_at)
);

-- System logs table for monitoring and debugging
CREATE TABLE system_logs (
    id VARCHAR(50) PRIMARY KEY,
    device_id VARCHAR(20),
    log_level ENUM('info', 'warning', 'error', 'debug') DEFAULT 'info',
    message TEXT NOT NULL,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE SET NULL,
    INDEX idx_device_id (device_id),
    INDEX idx_log_level (log_level),
    INDEX idx_created_at (created_at)
);

-- Settings table for system configuration
CREATE TABLE system_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_setting_key (setting_key)
);

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, description) VALUES
('max_recording_duration', '7200', 'Maximum recording duration in seconds (2 hours)'),
('default_video_quality', '720p', 'Default video quality for new devices'),
('auto_cleanup_days', '30', 'Days to keep recordings before auto-cleanup'),
('max_concurrent_streams', '50', 'Maximum number of concurrent streams'),
('enable_audio_recording', 'true', 'Enable audio recording by default'),
('storage_quota_gb', '1000', 'Storage quota in GB'),
('notification_email', '', 'Email for system notifications');
