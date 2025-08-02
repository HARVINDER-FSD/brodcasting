-- Seed data for ClassroomWatch Pro

-- Insert sample admin users
INSERT INTO admin_users (id, username, email, password_hash, role) VALUES
('admin_001', 'admin', 'admin@school.edu', '$2b$10$example_hash_here', 'admin'),
('super_001', 'supervisor1', 'supervisor1@school.edu', '$2b$10$example_hash_here', 'supervisor'),
('super_002', 'supervisor2', 'supervisor2@school.edu', '$2b$10$example_hash_here', 'supervisor');

-- Insert sample classrooms
INSERT INTO classrooms (id, name, status, admin_id, qr_code_url) VALUES
('CR-A1B2C3D4', 'Mathematics - Room 101', 'recording', 'admin_001', '/qr-codes/CR-A1B2C3D4.png'),
('CR-E5F6G7H8', 'Science Lab - Room 205', 'online', 'super_001', '/qr-codes/CR-E5F6G7H8.png'),
('CR-I9J0K1L2', 'English - Room 103', 'offline', 'super_002', '/qr-codes/CR-I9J0K1L2.png'),
('CR-M3N4O5P6', 'History - Room 102', 'online', 'admin_001', '/qr-codes/CR-M3N4O5P6.png'),
('CR-Q7R8S9T0', 'Art Studio - Room 301', 'offline', 'super_001', '/qr-codes/CR-Q7R8S9T0.png');

-- Insert sample recordings
INSERT INTO recordings (id, classroom_id, filename, file_path, file_size, duration_seconds, thumbnail_url, status) VALUES
('rec_001', 'CR-A1B2C3D4', 'math_class_20240115_1030.mp4', '/recordings/2024/01/15/math_class_20240115_1030.mp4', 2147483648, 2732, '/thumbnails/rec_001.jpg', 'completed'),
('rec_002', 'CR-E5F6G7H8', 'science_lab_20240115_0915.mp4', '/recordings/2024/01/15/science_lab_20240115_0915.mp4', 1932735283, 2325, '/thumbnails/rec_002.jpg', 'completed'),
('rec_003', 'CR-I9J0K1L2', 'english_class_20240114_1420.mp4', '/recordings/2024/01/14/english_class_20240114_1420.mp4', 2040109465, 2538, '/thumbnails/rec_003.jpg', 'completed'),
('rec_004', 'CR-A1B2C3D4', 'math_class_20240114_1030.mp4', '/recordings/2024/01/14/math_class_20240114_1030.mp4', 1876543210, 2640, '/thumbnails/rec_004.jpg', 'completed'),
('rec_005', 'CR-M3N4O5P6', 'history_class_20240113_1100.mp4', '/recordings/2024/01/13/history_class_20240113_1100.mp4', 2234567890, 2880, '/thumbnails/rec_005.jpg', 'completed');

-- Insert sample live sessions
INSERT INTO live_sessions (id, classroom_id, admin_id, session_type) VALUES
('session_001', 'CR-A1B2C3D4', 'admin_001', 'recording'),
('session_002', 'CR-E5F6G7H8', 'super_001', 'monitoring');

-- Update last_seen timestamps for online classrooms
UPDATE classrooms SET last_seen = NOW() WHERE status IN ('online', 'recording');
