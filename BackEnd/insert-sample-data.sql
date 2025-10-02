-- Script para insertar datos de ejemplo en la base de datos db_cadepwebFinal
USE db_cadepwebFinal;

-- Insertar datos en la tabla departments (Departamentos de Guatemala)
INSERT INTO departments (id_department, name_department) VALUES
(1, 'Guatemala'),
(2, 'El Progreso'),
(3, 'Sacatepéquez'),
(4, 'Chimaltenango'),
(5, 'Escuintla'),
(6, 'Santa Rosa'),
(7, 'Sololá'),
(8, 'Totonicapán'),
(9, 'Quetzaltenango'),
(10, 'Suchitepéquez'),
(11, 'Retalhuleu'),
(12, 'San Marcos'),
(13, 'Huehuetenango'),
(14, 'Quiché'),
(15, 'Baja Verapaz'),
(16, 'Alta Verapaz'),
(17, 'Petén'),
(18, 'Izabal'),
(19, 'Zacapa'),
(20, 'Chiquimula'),
(21, 'Jalapa'),
(22, 'Jutiapa');

-- Insertar algunos municipios principales
INSERT INTO municipalities (id_municipality, id_department_municipality, name_municipality) VALUES
(101, 1, 'Guatemala'),
(102, 1, 'Santa Catarina Pinula'),
(103, 1, 'San José Pinula'),
(104, 1, 'San José del Golfo'),
(105, 1, 'Palencia'),
(201, 2, 'Guastatoya'),
(202, 2, 'Morazán'),
(203, 2, 'San Agustín Acasaguastlán'),
(301, 3, 'Antigua Guatemala'),
(302, 3, 'Jocotenango'),
(303, 3, 'Pastores'),
(401, 4, 'Chimaltenango'),
(402, 4, 'San José Poaquil'),
(403, 4, 'San Martín Jilotepeque'),
(501, 5, 'Escuintla'),
(502, 5, 'Santa Lucía Cotzumalguapa'),
(503, 5, 'La Democracia');

-- Insertar estados del sistema
INSERT INTO states (name_state) VALUES
('Activo'),
('Inactivo'),
('Pendiente'),
('Completado'),
('Cancelado'),
('En Proceso'),
('Suspendido'),
('Archivado');

-- Insertar roles del sistema
INSERT INTO roles (name_role, description_role, id_state_role, idcreate_user_role, idupdater_user_role) VALUES
('Administrador', 'Acceso completo al sistema', 1, 1, 1),
('Doctor', 'Médico especialista con acceso a pacientes y citas', 1, 1, 1),
('Enfermera', 'Personal de enfermería con acceso limitado', 1, 1, 1),
('Recepcionista', 'Personal de recepción para gestión de citas', 1, 1, 1),
('Contador', 'Personal contable para gestión financiera', 1, 1, 1);

-- Insertar usuarios del sistema
INSERT INTO users (name_user, password_user, id_role_user, id_state_user, idcreate_user_user, idupdater_user_user) VALUES
('admin', '$2b$10$rOvHPGkwYvY6.bJq0f/uUeHlDcHpuB9VVRp7KQOcvxo9f.Hs6', 1, 1, 1, 1),
('dr.garcia', '$2b$10$rOvHPGkwYvY6.bJq0f/uUeHlDcHpuB9VVRp7KQOcvxo9f.Hs6', 2, 1, 1, 1),
('enf.maria', '$2b$10$rOvHPGkwYvY6.bJq0f/uUeHlDcHpuB9VVRp7KQOcvxo9f.Hs6', 3, 1, 1, 1),
('recep.ana', '$2b$10$rOvHPGkwYvY6.bJq0f/uUeHlDcHpuB9VVRp7KQOcvxo9f.Hs6', 4, 1, 1, 1),
('cont.luis', '$2b$10$rOvHPGkwYvY6.bJq0f/uUeHlDcHpuB9VVRp7KQOcvxo9f.Hs6', 5, 1, 1, 1);

-- Insertar sucursales
INSERT INTO branches (name_branch, phone_branch, id_municipality_branch, id_department_branch, id_state_branch, idcreate_user_branch, idupdater_user_branch) VALUES
('CADEP Central', '2234-5678', 101, 1, 1, 1, 1),
('CADEP Zona 10', '2334-5678', 101, 1, 1, 1, 1),
('CADEP Antigua', '7832-1234', 301, 3, 1, 1, 1),
('CADEP Escuintla', '7885-9876', 501, 5, 1, 1, 1);

-- Insertar áreas médicas
INSERT INTO areas (name_area, description_area, duration_area, id_state_area, idcreate_user_area, idupdater_user_area) VALUES
('Cardiología', 'Especialidad médica que se encarga del estudio, diagnóstico y tratamiento de las enfermedades del corazón', '01:00:00', 1, 1, 1),
('Pediatría', 'Especialidad médica que estudia al niño y sus enfermedades', '00:45:00', 1, 1, 1),
('Ginecología', 'Especialidad médica que trata las enfermedades del sistema reproductor femenino', '00:30:00', 1, 1, 1),
('Neurología', 'Especialidad médica que trata los trastornos del sistema nervioso', '01:30:00', 1, 1, 1),
('Dermatología', 'Especialidad médica que se dedica al estudio de la estructura y función de la piel', '00:30:00', 1, 1, 1),
('Oftalmología', 'Especialidad médica que estudia las enfermedades de los ojos', '00:45:00', 1, 1, 1),
('Traumatología', 'Especialidad médica que se dedica al estudio de las lesiones del aparato locomotor', '00:45:00', 1, 1, 1);

-- Insertar pacientes de ejemplo
INSERT INTO patients (id_patient, cui_patient, firstname_patient, middlename_patient, lastname_patient, secondlastname_patient, birthdate_patient, idbirth_department_patient, idbirth_municipality_patient, age_patient, weight_patient, schooling_patient, phone_patient, id_department_patient, id_municipality_patient, address_patient, gender_patient, religion_patient, maritalstatus_patient, dependentfamily_patient, reasonforconsultation_patient, referreddoctor_patient, status_patient, idcreate_user_patient, id_branch_patient, id_state_patient, idupdater_user_patient) VALUES
(1001, '1234567890101', 'María', 'Elena', 'García', 'López', '1985-03-15', 1, 101, 39, 65.5, 'Universitaria', '5551-2345', 1, 101, 'Zona 1, Ciudad de Guatemala', 'Femenino', 'Católica', 'Casada', 1, 'Dolor de cabeza frecuente', 'Dr. Rodríguez', 'Activo', 1, 1, 1, 1),
(1002, '1234567890102', 'Carlos', 'Antonio', 'Morales', 'Hernández', '1990-07-22', 1, 101, 34, 78.2, 'Secundaria', '5551-3456', 1, 101, 'Zona 7, Ciudad de Guatemala', 'Masculino', 'Evangélica', 'Soltero', 0, 'Revisión general', 'Dr. Martínez', 'Activo', 1, 1, 1, 1),
(1003, '1234567890103', 'Ana', 'Sofía', 'Jiménez', 'Castillo', '1978-11-08', 3, 301, 45, 58.7, 'Primaria', '7832-4567', 3, 301, 'Centro, Antigua Guatemala', 'Femenino', 'Católica', 'Viuda', 1, 'Dolor en el pecho', 'Dr. González', 'Activo', 1, 3, 1, 1),
(1004, '1234567890104', 'Luis', 'Fernando', 'Vásquez', 'Ruiz', '1995-01-30', 5, 501, 29, 82.1, 'Universitaria', '7885-5678', 5, 501, 'Barrio El Centro, Escuintla', 'Masculino', 'Católica', 'Casado', 1, 'Lesión en la rodilla', 'Dr. Pérez', 'Activo', 1, 4, 1, 1),
(1005, '1234567890105', 'Patricia', 'Isabel', 'Ramírez', 'Torres', '1988-09-12', 1, 102, 35, 62.3, 'Técnica', '5551-6789', 1, 102, 'Santa Catarina Pinula', 'Femenino', 'Evangélica', 'Soltera', 0, 'Control prenatal', 'Dra. Méndez', 'Activo', 1, 2, 1, 1);

-- Insertar empleados
INSERT INTO employees (cui_employee, firstname_employee, lastname_employee, profession_employee, phone_employee, id_user_employee, birthdate_employee, idbirth_department_employee, idbirth_municipality_employee, age_employee, id_department_employee, id_municipality_employee, address_employee, gender_employee, maritalstatus_employee, id_area_employee, id_branch_employee, id_state_employee, idcreate_user_employee, idupdater_user_employee) VALUES
('2345678901234', 'Roberto', 'García', 'Cardiólogo especialista en arritmias', '5552-1111', 2, '1975-05-20', 1, 101, 49, 1, 101, 'Zona 14, Ciudad de Guatemala', 'Masculino', 'Casado', 1, 1, 1, 1, 1),
('2345678901235', 'María', 'Fernández', 'Enfermera registrada con especialidad en cuidados intensivos', '5552-2222', 3, '1982-08-15', 1, 101, 42, 1, 101, 'Zona 12, Ciudad de Guatemala', 'Femenino', 'Soltera', 1, 1, 1, 1, 1),
('2345678901236', 'Ana', 'Morales', 'Recepcionista con experiencia en atención al cliente', '5552-3333', 4, '1990-12-03', 1, 101, 33, 1, 101, 'Zona 6, Ciudad de Guatemala', 'Femenino', 'Casada', 1, 2, 1, 1, 1),
('2345678901237', 'Luis', 'Contreras', 'Contador público autorizado', '5552-4444', 5, '1985-03-10', 1, 101, 39, 1, 101, 'Zona 9, Ciudad de Guatemala', 'Masculino', 'Casado', 1, 1, 1, 1, 1);

-- Insertar archivos médicos
INSERT INTO archives (id_patient_archive, idcreate_user_archive, idupdater_user_archive) VALUES
(1001, 1, 1),
(1002, 1, 1),
(1003, 1, 1),
(1004, 1, 1),
(1005, 1, 1);

-- Insertar horarios
INSERT INTO schedules (hour_schedule, idcreate_user_schedule, idupdater_user_schedule) VALUES
('08:00:00', 1, 1),
('08:30:00', 1, 1),
('09:00:00', 1, 1),
('09:30:00', 1, 1),
('10:00:00', 1, 1),
('10:30:00', 1, 1),
('11:00:00', 1, 1),
('11:30:00', 1, 1),
('14:00:00', 1, 1),
('14:30:00', 1, 1),
('15:00:00', 1, 1),
('15:30:00', 1, 1),
('16:00:00', 1, 1),
('16:30:00', 1, 1);

-- Insertar días de la semana
INSERT INTO weeks (name_week) VALUES
('Lunes'),
('Martes'),
('Miércoles'),
('Jueves'),
('Viernes'),
('Sábado'),
('Domingo');

-- Insertar citas médicas
INSERT INTO appointments (id_employee_appointment, date_appointment, id_state_appointment, idcreate_user_appointment, idupdater_user_appointment) VALUES
(1, '2024-01-15 09:00:00', 3, 1, 1),
(1, '2024-01-15 10:30:00', 4, 1, 1),
(2, '2024-01-16 14:00:00', 3, 1, 1),
(1, '2024-01-17 08:30:00', 1, 1, 1),
(2, '2024-01-18 15:30:00', 3, 1, 1);

-- Insertar estructura de citas
INSERT INTO structureappointments (id_appointment_structureappointment, id_user_structureappointment, id_patient_structureappointment, id_schedule_structureappointment, id_week_structureappointment, active_structureappointment, idcreate_user_structureappointment, idupdater_user_structureappointment) VALUES
(1, 2, 1001, 3, 1, 1, 1, 1),
(2, 2, 1002, 5, 1, 1, 1, 1),
(3, 3, 1003, 9, 2, 1, 1, 1),
(4, 2, 1004, 1, 3, 1, 1, 1),
(5, 3, 1005, 12, 4, 1, 1, 1);

-- Insertar reportes de citas
INSERT INTO appointmentreports (id_archive_appointmentreport, id_appointment_appointmentreport, objective_appointmentreport, observations_appointmentreport, height_appointmentreport, weight_appointmentreport, idcreate_user_appointmentreport, idupdater_user_appointmentreport) VALUES
(1, 1, 'Evaluación cardiológica', 'Paciente presenta síntomas de arritmia leve. Se recomienda seguimiento.', 165.0, 65.5, 2, 2),
(2, 2, 'Consulta general', 'Paciente en buen estado general. Signos vitales normales.', 175.0, 78.2, 2, 2),
(3, 3, 'Evaluación dolor torácico', 'Se descarta problema cardiaco. Posible origen muscular.', 158.0, 58.7, 3, 3);

-- Insertar relaciones familiares
INSERT INTO relatives (idprincipal_patient_relative, idsecondary_patient_relative, relationship_relative, idcreate_user_relative, idupdater_user_relative) VALUES
(1001, 1002, 'Hermanos', 1, 1),
(1003, 1005, 'Madre-Hija', 1, 1);

-- Insertar áreas de pacientes
INSERT INTO patientareas (id_patient_patientarea, id_area_patientarea, idcreate_user_patientarea, idupdater_user_patientarea) VALUES
(1001, 1, 1, 1),  -- María en Cardiología
(1002, 2, 1, 1),  -- Carlos en Pediatría
(1003, 1, 1, 1),  -- Ana en Cardiología
(1004, 7, 1, 1),  -- Luis en Traumatología
(1005, 3, 1, 1);  -- Patricia en Ginecología

-- Insertar algunos donadores no registrados (la tabla donors usará el trigger para generar IDs)
INSERT INTO donors (email_donor, title_donor, firstname_donor, lastname_donor, country_donor, zipcode_donor, state_donor, address_donor, city_donor, phone_donor, mobile_donor, idupdater_user_donor) VALUES
('juan.perez@email.com', 'Sr.', 'Juan', 'Pérez', 'Guatemala', '01001', 'Guatemala', 'Zona 1, 5ta Avenida', 'Guatemala', '2234-5678', '5551-1234', 1),
('maria.lopez@email.com', 'Sra.', 'María', 'López', 'Guatemala', '01010', 'Guatemala', 'Zona 10, 12 Calle', 'Guatemala', '2334-5678', '5551-2345', 1),
('carlos.garcia@email.com', 'Sr.', 'Carlos', 'García', 'Guatemala', '03001', 'Sacatepéquez', 'Centro Histórico', 'Antigua Guatemala', '7832-1234', '5551-3456', 1);

-- Insertar algunos donadores registrados (la tabla registereddonors usará el trigger para generar IDs)
INSERT INTO registereddonors (email_registereddonor, username_registereddonor, password_registereddonor, title_registereddonor, firstname_registereddonor, lastname_registereddonor, country_registereddonor, zipcode_registereddonor, state_registereddonor, address_registereddonor, city_registereddonor, phone_registereddonor, mobile_registereddonor, idcreate_user_registereddonor, idupdater_user_registereddonor) VALUES
('ana.martinez@email.com', 'ana_martinez', '$2b$10$rOvHPGkwYvY6.bJq0f/uUeHlDcHpuB9VVRp7KQOcvxo9f.Hs6', 'Sra.', 'Ana', 'Martínez', 'Guatemala', '01012', 'Guatemala', 'Zona 12, 8va Avenida', 'Guatemala', '2234-7890', '5551-4567', 1, 1),
('luis.rodriguez@email.com', 'luis_rodriguez', '$2b$10$rOvHPGkwYvY6.bJq0f/uUeHlDcHpuB9VVRp7KQOcvxo9f.Hs6', 'Sr.', 'Luis', 'Rodríguez', 'Guatemala', '05001', 'Escuintla', 'Barrio El Centro', 'Escuintla', '7885-1234', '5551-5678', 1, 1);

-- Insertar algunas donaciones
INSERT INTO donations (donor_type_donation, id_donor_donation, amount_donation, currency_donation, paymentmethod_donation, transactionid_donation, notes_donation, id_patient_donations, idcreate_user_donation, idupdater_user_donation) VALUES
('S', 'S1', 500.00, 'GTQ', 'Efectivo', 'TXN001', 'Donación para tratamiento cardiológico', 1001, 1, 1),
('S', 'S2', 750.00, 'GTQ', 'Transferencia', 'TXN002', 'Apoyo para medicamentos', 1002, 1, 1),
('R', 'R1', 1000.00, 'GTQ', 'Tarjeta de Crédito', 'TXN003', 'Donación mensual', 1003, 1, 1),
('S', 'S3', 300.00, 'GTQ', 'Efectivo', 'TXN004', 'Apoyo para consulta', 1004, 1, 1),
('R', 'R2', 1200.00, 'GTQ', 'Transferencia', 'TXN005', 'Donación para cirugía', 1005, 1, 1);

-- Insertar algunos tokens de ejemplo (para pruebas)
INSERT INTO tokens (id_user_token, token_token, expires_token, active_token, ip_token, idcreate_user_token, idupdater_user_token) VALUES
(1, 'sample_token_admin_123', DATE_ADD(NOW(), INTERVAL 24 HOUR), 1, '192.168.1.100', 1, 1),
(2, 'sample_token_doctor_456', DATE_ADD(NOW(), INTERVAL 24 HOUR), 1, '192.168.1.101', 1, 1);

-- Mensaje de confirmación
SELECT 'Datos de ejemplo insertados correctamente en todas las tablas' AS mensaje;