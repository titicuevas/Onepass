-- Tabla de usuarios de la aplicación
CREATE TABLE app_user (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN', 'VALIDATOR')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tabla de eventos
CREATE TABLE event (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    location VARCHAR(150) NOT NULL,
    start_at TIMESTAMP NOT NULL,
    end_at TIMESTAMP NOT NULL,
    capacity INT,
    created_by BIGINT REFERENCES app_user(id),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tipo enum para el estado de las invitaciones
CREATE TYPE invitation_status AS ENUM ('CREATED', 'SENT', 'REDEEMED', 'EXPIRED', 'REVOKED');

-- Tabla de invitaciones
CREATE TABLE invitation (
    id BIGSERIAL PRIMARY KEY,
    event_id BIGINT NOT NULL REFERENCES event(id) ON DELETE CASCADE,
    invite_code VARCHAR(80) NOT NULL UNIQUE,
    guest_name VARCHAR(120),
    guest_email VARCHAR(180),
    status invitation_status NOT NULL DEFAULT 'CREATED',
    sent_at TIMESTAMP,
    redeemed_at TIMESTAMP,
    revoked_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tabla de logs de redención
CREATE TABLE redemption_log (
    id BIGSERIAL PRIMARY KEY,
    invitation_id BIGINT NOT NULL REFERENCES invitation(id) ON DELETE CASCADE,
    validator_id BIGINT REFERENCES app_user(id),
    result VARCHAR(20) NOT NULL CHECK (result IN ('OK', 'ALREADY_USED', 'REVOKED', 'EXPIRED', 'INVALID')),
    ip VARCHAR(64),
    device_id VARCHAR(64),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Índices para optimizar consultas
CREATE INDEX idx_invitation_event ON invitation(event_id);
CREATE INDEX idx_invitation_code ON invitation(invite_code);
CREATE INDEX idx_invitation_status ON invitation(status);
CREATE INDEX idx_redemption_log_invitation ON redemption_log(invitation_id);
CREATE INDEX idx_event_created_by ON event(created_by);
CREATE INDEX idx_user_email ON app_user(email);
