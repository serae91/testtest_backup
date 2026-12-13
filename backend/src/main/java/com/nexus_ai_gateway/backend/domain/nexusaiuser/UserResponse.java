package com.nexus_ai_gateway.backend.domain.nexusaiuser;

import java.util.UUID;

public record UserResponse(
        UUID id,
        UUID keycloakSubject,
        String firstName,
        String lastName,
        String username,
        String email,
        UserRole role
) {
}
