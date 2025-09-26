-- Added sample data for the computer school management system

-- Insert sample users
INSERT INTO users (email, name, password_hash, role, avatar_url) VALUES
('admin@cyberdata.com', 'Admin User', '$2b$10$example_hash', 'admin', '/placeholder.svg?height=40&width=40'),
('sarah.johnson@cyberdata.com', 'Dr. Sarah Johnson', '$2b$10$example_hash', 'instructor', '/placeholder.svg?height=40&width=40'),
('michael.chen@cyberdata.com', 'Dr. Michael Chen', '$2b$10$example_hash', 'instructor', '/placeholder.svg?height=40&width=40'),
('alex.rodriguez@cyberdata.com', 'Alex Rodriguez', '$2b$10$example_hash', 'instructor', '/placeholder.svg?height=40&width=40'),
('john.doe@example.com', 'John Doe', '$2b$10$example_hash', 'student', '/placeholder.svg?height=40&width=40'),
('jane.smith@example.com', 'Jane Smith', '$2b$10$example_hash', 'student', '/placeholder.svg?height=40&width=40'),
('mike.wilson@example.com', 'Mike Wilson', '$2b$10$example_hash', 'student', '/placeholder.svg?height=40&width=40')
ON CONFLICT (email) DO NOTHING;

-- Insert sample courses with naira pricing
INSERT INTO courses (title, description, instructor_id, price_naira, duration_weeks, image_url, status) VALUES
('Full Stack Web Development', 'Master modern web development with React, Node.js, and databases', 2, 299000, 12, '/web-development-coding-screen.png', 'active'),
('Data Science & Analytics', 'Learn Python, machine learning, and data visualization techniques', 3, 399000, 16, '/data-science-charts-graphs.jpg', 'active'),
('Cybersecurity Fundamentals', 'Protect systems and networks with comprehensive security training', 4, 349000, 10, '/cybersecurity-shield-lock.jpg', 'active'),
('Cloud Computing (AWS)', 'Master Amazon Web Services and cloud architecture principles', 2, 449000, 14, '/cloud-computing-servers.jpg', 'active'),
('Mobile App Development', 'Build iOS and Android apps with React Native and Flutter', 3, 329000, 12, '/mobile-app-development-phone.jpg', 'active'),
('Digital Marketing', 'Master SEO, social media, and online advertising strategies', 4, 199000, 8, '/digital-marketing-analytics.png', 'active');

-- Insert sample enrollments
INSERT INTO enrollments (student_id, course_id, progress, completed_at, certificate_issued) VALUES
(5, 1, 75, NULL, false),
(6, 1, 90, NULL, false),
(7, 1, 45, NULL, false),
(5, 2, 60, NULL, false),
(6, 3, 100, NOW() - INTERVAL '1 week', true),
(7, 4, 30, NULL, false);

-- Insert sample course reviews
INSERT INTO course_reviews (enrollment_id, rating, review_text) VALUES
(1, 5, 'Excellent course! Very comprehensive and well-structured.'),
(2, 4, 'Great content, but could use more practical examples.'),
(3, 5, 'Outstanding instructor and course materials.'),
(4, 4, 'Good course overall, learned a lot about data science.'),
(5, 5, 'Perfect introduction to cybersecurity concepts.');

-- Insert sample messages
INSERT INTO messages (sender_id, recipient_id, course_id, subject, message, is_read) VALUES
(5, 2, 1, 'Question about React Hooks', 'Could you explain the difference between props and state?', false),
(6, 2, 1, 'Thank you', 'Thank you for the detailed feedback on my project!', true),
(7, 2, 1, 'Authentication Issue', 'I am having trouble with the authentication module.', false),
(5, 3, 2, 'Data Visualization', 'Can you recommend additional resources for data visualization?', true);
