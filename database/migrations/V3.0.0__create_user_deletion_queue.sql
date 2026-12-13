CREATE TABLE user_deletion_queue (
    user_id UUID PRIMARY KEY,
    keycloak_subject UUID NOT NULL
);
