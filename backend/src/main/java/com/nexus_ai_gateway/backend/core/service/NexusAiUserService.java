package com.nexus_ai_gateway.backend.core.service;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUser;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NexusAiUserService {
    private final NexusAiUserRepository nexusAiUserRepository;

    @Transactional
    public NexusAiUser getOrCreate(final Jwt jwt) {
        final NexusAiUser user = getNewOrUpdatedUser(jwt);
        return nexusAiUserRepository.save(user);
    }

    private NexusAiUser getNewOrUpdatedUser(final Jwt jwt) {
        final UUID keycloakSubject = getSubject(jwt);

        final NexusAiUser user = nexusAiUserRepository
                .findByKeycloakSubject(keycloakSubject)
                .orElseGet(() -> NexusAiUser.builder()
                        .keycloakSubject(keycloakSubject)
                        .build());

        user.setFirstName(jwt.getClaimAsString("given_name"));
        user.setLastName(jwt.getClaimAsString("family_name"));
        user.setUsername(jwt.getClaimAsString("preferred_username"));
        user.setEmail(jwt.getClaimAsString("email"));

        return user;
    }

    public NexusAiUser getCurrentUser(final Jwt jwt) {
        final UUID keycloakSubject = getSubject(jwt);
        return nexusAiUserRepository.findByKeycloakSubject(keycloakSubject).orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "User not found"));
    }

    private UUID getSubject(final Jwt jwt) {
        return UUID.fromString(
                Objects.requireNonNull(jwt.getSubject(), "Validated JWT must have a subject"));
    }
}
