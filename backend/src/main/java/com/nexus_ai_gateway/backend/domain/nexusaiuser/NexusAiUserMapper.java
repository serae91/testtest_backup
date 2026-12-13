package com.nexus_ai_gateway.backend.domain.nexusaiuser;

public final class NexusAiUserMapper {
    public static UserResponse getUserResponse(NexusAiUser user) {
        return new UserResponse(user.getId(), user.getKeycloakSubject(), user.getFirstName(), user.getLastName(), user.getUsername(), user.getEmail(), user.getRole());
    }
}
