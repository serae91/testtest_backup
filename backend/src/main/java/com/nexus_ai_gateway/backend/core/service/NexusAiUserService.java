package com.nexus_ai_gateway.backend.core.service;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUser;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUserMapper;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.UserResponse;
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
    public UserResponse getOrCreate(final Jwt jwt) {
        final String subject = jwt.getSubject();
        if (subject == null) throw new NullPointerException("Jwt Subject is null");
        final UUID keycloakSubject = UUID.fromString(subject);
        final NexusAiUser nexusAiUser = NexusAiUser.builder()
                .keycloakSubject(keycloakSubject)
                .firstName(jwt.getClaim("firstName"))
                .lastName(jwt.getClaim("lastName"))
                .username(jwt.getClaim("username"))
                .email(jwt.getClaim("email"))
                .build();
        nexusAiUserRepository.save(nexusAiUser);
        return NexusAiUserMapper.getUserResponse(nexusAiUser);
    }
}
