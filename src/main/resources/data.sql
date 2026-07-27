INSERT INTO app_user (id, username, password) VALUES
(100, 'aarav.sharma@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW'),
(101, 'diya.patel@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW'),
(102, 'rakesh.mehta@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW'),
(103, 'sneha.kapoor@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW')
ON CONFLICT (username) DO NOTHING;

INSERT INTO user_roles (user_id, roles) 
SELECT 100, 'PATIENT' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=100 AND roles='PATIENT');
INSERT INTO user_roles (user_id, roles) 
SELECT 101, 'PATIENT' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=101 AND roles='PATIENT');
INSERT INTO user_roles (user_id, roles) 
SELECT 102, 'DOCTOR' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=102 AND roles='DOCTOR');
INSERT INTO user_roles (user_id, roles) 
SELECT 103, 'DOCTOR' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=103 AND roles='DOCTOR');

INSERT INTO app_user (id, username, password) VALUES
(104, 'admin@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW'),
(105, 'superadmin@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW'),
(106, 'pharmacist@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW'),
(107, 'receptionist@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW'),
(108, 'labtech@example.com', '$2a$10$GRLdNijSQMUvl/au9ofL.eDwmoohzzS7.rmNSJZ.0FxO/BTk76klW')
ON CONFLICT (username) DO NOTHING;

INSERT INTO user_roles (user_id, roles) 
SELECT 104, 'ADMIN' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=104 AND roles='ADMIN');
INSERT INTO user_roles (user_id, roles) 
SELECT 105, 'ADMIN' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=105 AND (roles='ADMIN' OR roles='SUPER_ADMIN'));
/* INSERT INTO user_roles (user_id, roles) 
SELECT 106, 'PHARMACIST' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=106 AND roles='PHARMACIST');
INSERT INTO user_roles (user_id, roles) 
SELECT 107, 'RECEPTIONIST' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=107 AND roles='RECEPTIONIST');
INSERT INTO user_roles (user_id, roles) 
SELECT 108, 'LAB_TECHNICIAN' WHERE NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id=108 AND roles='LAB_TECHNICIAN'); */

INSERT INTO patient (user_id, name, gender, birth_date, email, blood_group) VALUES
(100, 'Aarav Sharma', 'MALE', '1990-05-10', 'aarav.sharma@example.com', 'O_POSITIVE'),
(101, 'Diya Patel', 'FEMALE', '1995-08-20', 'diya.patel@example.com', 'A_POSITIVE')
ON CONFLICT (email) DO NOTHING;

INSERT INTO doctor (user_id, name, specialization, email) VALUES
(102, 'Dr. Rakesh Mehta', 'Cardiology', 'rakesh.mehta@example.com'),
(103, 'Dr. Sneha Kapoor', 'Dermatology', 'sneha.kapoor@example.com')
ON CONFLICT (email) DO NOTHING;

INSERT INTO department (id, name, head_doctor_user_id) VALUES
(200, 'Cardiology', 102),
(201, 'Dermatology', 103)
ON CONFLICT (name) DO NOTHING;