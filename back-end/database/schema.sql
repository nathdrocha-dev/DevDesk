CREATE DATABASE IF NOT EXISTS devdesk
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE devdesk;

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
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    requester VARCHAR(100) NOT NULL,

    PRIMARY KEY (id),
    KEY idx_tickets_status (status),
    KEY idx_tickets_category (category),
    KEY idx_tickets_priority (priority)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;
