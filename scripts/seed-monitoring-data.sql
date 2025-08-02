-- Seed data for Live Classroom Monitoring System

-- Insert sample devices
INSERT INTO devices (id, name, mobile_number, status, stream_quality, qr_code_data, stream_url, current_viewers) VALUES
('DEV-A1B2C3D4', 'Mathematics Room 101', '+1234567890', 'recording', '720p', '{"deviceId":"DEV-A1B2C3D4","classroomName":"Mathematics Room 101","mobileNumber":"+1234567890","type":"classroom-device"}', 'wss://stream.example.com/DEV-A1B2C3D4', 3),
('DEV-E5F6G7H8', 'Science Lab 205', '+1234567891', 'live', '1080p', '{"deviceId":"DEV-E5F6G7H8","classroomName":"Science Lab 205","mobileNumber":"+1234567891","type":"classroom-device"}', 'wss://stream.example.com/DEV-E5F6G7H8', 1),
('DEV-I9J0K1L2', 'English Room 103', '+1234567892', 'offline', '720p', '{"deviceId":"DEV-I9J0K1L2","classroomName":"English Room 103","mobileNumber":"+1234567892","type":"classroom-device"}', 'wss://stream.example.com/DEV-I9J0K1L2', 0),
('DEV-M3N4O5P6', 'History Room 102', '+1234567893', 'live', '720p', '{"deviceId":"DEV-M3N4O5P6","classroomName":"History Room 102","mobileNumber":"+1234567893","type":"classroom-device"}', 'wss://stream.example.com/DEV-M3N4O5P6', 2),
('DEV-Q7R8S9T0', 'Art Studio 301', '+1234567894', 'offline', '480p', '{"deviceId":"DEV-Q7R8S9T0","classroomName":"Art Studio 301","mobileNumber":"+1234567894","type":"classroom-device"}', 'wss://stream.example.com/DEV-Q7R8S9T0', 0);

-- Insert sample recordings
INSERT INTO recordings (id, device_id, device_name, filename, file_path, file_size, duration_seconds, duration_formatted, thumbnail_url, category, status) VALUES
('rec_001', 'DEV-A1B2C3D4', 'Mathematics Room 101', 'math_algebra_20240115_1030.mp4', '/recordings/2024/01/15/math_algebra_20240115_1030.mp4', 2147483648, 2732, '45:32', '/thumbnails/rec_001.jpg', 'Mathematics', 'completed'),
('rec_002', 'DEV-E5F6G7H8', 'Science Lab 205', 'chemistry_experiment_20240115_0915.mp4', '/recordings/2024/01/15/chemistry_experiment_20240115_0915.mp4', 1932735283, 2325, '38:45', '/thumbnails/rec_002.jpg', 'Science', 'completed'),
('rec_003', 'DEV-I9J0K1L2', 'English Room 103', 'literature_discussion_20240114_1420.mp4', '/recordings/2024/01/14/literature_discussion_20240114_1420.mp4', 2040109465, 2538, '42:18', '/thumbnails/rec_003.jpg', 'English', 'completed'),
('rec_004', 'DEV-A1B2C3D4', 'Mathematics Room 101', 'geometry_lesson_20240114_1030.mp4', '/recordings/2024/01/14/geometry_lesson_20240114_1030.mp4', 1876543210, 2640, '44:00', '/thumbnails/rec_004.jpg', 'Mathematics', 'completed'),
('rec_005', 'DEV-M3N4O5P6', 'History Room 102', 'world_war_lecture_20240113_1100.mp4', '/recordings/2024/01/13/world_war_lecture_20240113_1100.mp4', 2234567890, 2880, '48:00', '/thumbnails/rec_005.jpg', 'History', 'completed'),
('rec_006', 'DEV-E5F6G7H8', 'Science Lab 205', 'physics_demo_20240112_1400.mp4', '/recordings/2024/01/12/physics_demo_20240112_1400.mp4', 1654321098, 1980, '33:00', '/thumbnails/rec_006.jpg', 'Science', 'completed');

-- Insert sample live sessions
INSERT INTO live_sessions (id, device_id, session_type, viewer_count, stream_quality, total_duration_seconds) VALUES
('session_001', 'DEV-A1B2C3D4', 'recording', 3, '720p', 1800),
('session_002', 'DEV-E5F6G7H8', 'streaming', 1, '1080p', 900),
('session_003', 'DEV-M3N4O5P6', 'streaming', 2, '720p', 1200);

-- Insert sample stream viewers
INSERT INTO stream_viewers (id, session_id, viewer_ip, user_agent) VALUES
('viewer_001', 'session_001', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
('viewer_002', 'session_001', '192.168.1.101', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'),
('viewer_003', 'session_001', '192.168.1.102', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36'),
('viewer_004', 'session_002', '192.168.1.103', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
('viewer_005', 'session_003', '192.168.1.104', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'),
('viewer_006', 'session_003', '192.168.1.105', 'Mozilla/5.0 (iPad; CPU OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15');

-- Insert sample device connections
INSERT INTO device_connections (id, device_id, connection_token, expires_at) VALUES
('conn_001', 'DEV-A1B2C3D4', 'token_a1b2c3d4e5f6g7h8i9j0', DATE_ADD(NOW(), INTERVAL 30 DAY)),
('conn_002', 'DEV-E5F6G7H8', 'token_e5f6g7h8i9j0k1l2m3n4', DATE_ADD(NOW(), INTERVAL 30 DAY)),
('conn_003', 'DEV-I9J0K1L2', 'token_i9j0k1l2m3n4o5p6q7r8', DATE_ADD(NOW(), INTERVAL 30 DAY)),
('conn_004', 'DEV-M3N4O5P6', 'token_m3n4o5p6q7r8s9t0u1v2', DATE_ADD(NOW(), INTERVAL 30 DAY)),
('conn_005', 'DEV-Q7R8S9T0', 'token_q7r8s9t0u1v2w3x4y5z6', DATE_ADD(NOW(), INTERVAL 30 DAY));

-- Insert sample system logs
INSERT INTO system_logs (id, device_id, log_level, message, metadata) VALUES
('log_001', 'DEV-A1B2C3D4', 'info', 'Device connected successfully', '{"ip": "192.168.1.50", "user_agent": "ClassroomApp/1.0"}'),
('log_002', 'DEV-E5F6G7H8', 'info', 'Recording started', '{"quality": "1080p", "duration_expected": 3600}'),
('log_003', 'DEV-I9J0K1L2', 'warning', 'Connection lost, attempting reconnect', '{"retry_count": 2, "last_error": "network_timeout"}'),
('log_004', 'DEV-A1B2C3D4', 'info', 'Recording completed successfully', '{"file_size": 2147483648, "duration": 2732}'),
('log_005', 'DEV-M3N4O5P6', 'info', 'Stream quality changed', '{"old_quality": "480p", "new_quality": "720p"}');

-- Update last_seen timestamps for online devices
UPDATE devices SET last_seen = NOW() WHERE status IN ('live', 'recording');
