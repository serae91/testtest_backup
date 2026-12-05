package com.nexus_ai_gateway.backend.core.service;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUser;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;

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
        final String subject = jwt.getSubject();
        if (subject == null) throw new NullPointerException("JWT subject is null");
        final UUID keycloakSubject = UUID.fromString(subject);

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
}
