CREATE DATABASE IF NOT EXISTS devdesk
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE devdesk;

-- Modelo principal usado pelo frontend e pelas rotas /api/tickets.
CREATE TABLE IF NOT EXISTS tickets (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    title VARCHAR(120) NOT NULL,
    description VARCHAR(2000) NOT NULL,
    category ENUM(
        'Hardware',
        'Rede',
        'Software',
        'Acesso',
        'Outro'
    ) NOT NULL,
    priority ENUM(
        'baixa',
        'media',
        'alta'
    ) NOT NULL,
    status ENUM(
        'aberto',
        'em_andamento',
        'finalizado'
    ) NOT NULL DEFAULT 'aberto',
    -- Data de criação usada como createdAt no JSON da API.
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    requester VARCHAR(100) NOT NULL,

    PRIMARY KEY (id),
    KEY idx_tickets_status (status),
    KEY idx_tickets_category (category),
    KEY idx_tickets_priority (priority),
    KEY idx_tickets_created_at (created_at)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;
