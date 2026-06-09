INSERT INTO users (id, email, name, password)
VALUES (10, 'marinmanuela21@gmail.com', 'Manuela', 'Apolo123');

INSERT INTO routine (name, description, creation_date, is_predefined, user_id)
VALUES ('Rutina Cardio Básica', 'Entrenamiento cardiovascular para principiantes', NOW(), true, 10);

INSERT INTO routine (name, description, creation_date, is_predefined, user_id)
VALUES ('Rutina Fuerza Tren Superior', 'Ejercicios para pecho, hombros y brazos', NOW(), true, 10);

INSERT INTO routine (name, description, creation_date, is_predefined, user_id)
VALUES ('Rutina Core', 'Fortalecimiento abdominal y lumbar', NOW(), true, 10);


INSERT INTO exercise_type (name) VALUES ('Cardio');
INSERT INTO exercise_type (name) VALUES ('Fuerza');
INSERT INTO exercise_type (name) VALUES ('Flexibilidad');
INSERT INTO exercise_type (name) VALUES ('Resistencia');
INSERT INTO exercise_type (name) VALUES ('Movilidad');
INSERT INTO exercise_type (name) VALUES ('Equilibrio');
INSERT INTO exercise_type (name) VALUES ('Funcional');
INSERT INTO exercise_type (name) VALUES ('Pliometría');
INSERT INTO exercise_type (name) VALUES ('Core');
INSERT INTO exercise_type (name) VALUES ('Estiramiento');
INSERT INTO exercise_type (name) VALUES ('HIIT');
INSERT INTO exercise_type (name) VALUES ('Calentamiento');
INSERT INTO exercise_type (name) VALUES ('Recuperación');
INSERT INTO exercise_type (name) VALUES ('Yoga');
INSERT INTO exercise_type (name) VALUES ('Pilates');

INSERT INTO place (name, type, address, capacity) VALUES
('Cancha Principal', 'CANCHA', 'Carrera 10 #15-20', 100);
INSERT INTO place (name, type, address, capacity) VALUES
('Cancha Sintética Norte', 'CANCHA', 'Calle 25 #8-45', 80);
INSERT INTO place (name, type, address, capacity) VALUES
('Piscina Olímpica', 'PISCINA', 'Avenida 5 #30-10', 50);
INSERT INTO place (name, type, address, capacity) VALUES
('Gimnasio Central', 'GIMNASIO', 'Carrera 12 #22-18', 120);
INSERT INTO place (name, type, address, capacity) VALUES
('Salón de Yoga', 'SALON', 'Calle 18 #14-25', 30);
INSERT INTO place (name, type, address, capacity) VALUES
('Cancha de Baloncesto', 'CANCHA', 'Avenida 3 #11-40', 60);
INSERT INTO place (name, type, address, capacity) VALUES
('Pista Atlética', 'PISTA', 'Carrera 20 #50-60', 200);

