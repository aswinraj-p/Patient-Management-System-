-- Sample data for services, patients, and bills

-- Services
INSERT INTO services (service_name, description, price) VALUES
('General Consultation', 'Doctor consultation', 500.00),
('Medical Checkup', 'General health checkup', 1000.00),
('Blood Test', 'Basic blood examination', 350.00),
('ECG Test', 'Heart examination', 600.00),
('X-Ray', 'X-Ray examination', 800.00),
('Dental Consultation', 'Dental checkup', 400.00);

-- Patients
INSERT INTO patients (patient_code, name, age, gender, phone, email, address) VALUES
('PAT-1001', 'Arun Kumar', 25, 'Male', '9876543210', 'arun@gmail.com', 'Chennai'),
('PAT-1002', 'Priya', 30, 'Female', '9876543211', 'priya@gmail.com', 'Chidambaram'),
('PAT-1003', 'Karthik', 40, 'Male', '9876543212', 'karthik@gmail.com', 'Cuddalore');

-- Bills (assuming patient IDs 1,2,3)
INSERT INTO bills (bill_number, patient_id, description, amount, tax, payment_status) VALUES
('BILL-1001', 1, 'General Consultation', 500.00, 50.00, 'Pending'),
('BILL-1002', 2, 'Medical Checkup', 1000.00, 100.00, 'Pending'),
('BILL-1003', 3, 'Blood Test', 350.00, 35.00, 'Pending');
