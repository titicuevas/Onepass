-- Insertar usuario administrador inicial
-- Password: admin123 (hash generado con BCrypt)
INSERT INTO app_user (name, email, password_hash, role) 
VALUES ('Administrador', 'admin@onepass.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'ADMIN');
