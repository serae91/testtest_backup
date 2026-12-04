CREATE TABLE users (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    keycloak_subject UUID          NOT NULL UNIQUE,
    first_name       VARCHAR(255),
    last_name        VARCHAR(255),
    username         VARCHAR(255)  NOT NULL UNIQUE,
    email            VARCHAR(255)  NOT NULL UNIQUE,
    CHECK (email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);