package com.nexus_ai_gateway.backend.core.service;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUser;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUserMapper;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.UserResponse;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.UserRole;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NexusAiUserService {
    private final NexusAiUserRepository nexusAiUserRepository;
    private final SecurityContextJwtExtractor securityContextJwtExtractor;
    private final JdbcTemplate jdbcTemplate;

    public Page<UserResponse> getPaginatedUsers(final Pageable pageable) {
        final Page<NexusAiUser> users = nexusAiUserRepository.findAll(
                PageRequest.
                        of(
                                pageable.getPageNumber(),
                                pageable.getPageSize(),
                                Sort.by("username")
                                        .and(Sort.by("id")
                                        )
                        )
        );
        return users.map(NexusAiUserMapper::getUserResponse);
    }

    @Transactional
    public NexusAiUser getOrCreate(final Jwt jwt) {
        final NexusAiUser user = getNewOrUpdatedUser(jwt);
        return nexusAiUserRepository.save(user);
    }

    @Transactional
    public void delete(final UUID userId) {
        final NexusAiUser user = nexusAiUserRepository.findById(userId).orElseThrow();
        if (user.getRole() == UserRole.ADMIN) {
            throw new IllegalArgumentException("Admins can not be deleted");
        }
        jdbcTemplate.update("""
                INSERT INTO user_deletion_queue (user_id, keycloak_subject)
                VALUES (?, ?)
                ON CONFLICT (user_id) DO NOTHING
                """, userId, Objects.requireNonNull(user.getKeycloakSubject(), "User must have a Keycloak subject"));
    }

    private NexusAiUser getNewOrUpdatedUser(final Jwt jwt) {
        final UUID keycloakSubject = getSubject(jwt);

        final NexusAiUser user = nexusAiUserRepository
                .findByKeycloakSubject(keycloakSubject)
                .orElseGet(() -> NexusAiUser.builder()
                        .keycloakSubject(keycloakSubject)
                        .role(UserRole.USER)
                        .build());

        user.setFirstName(jwt.getClaimAsString("given_name"));
        user.setLastName(jwt.getClaimAsString("family_name"));
        user.setUsername(jwt.getClaimAsString("preferred_username"));
        user.setEmail(jwt.getClaimAsString("email"));

        return user;
    }

    public NexusAiUser getCurrentUser() {
        final String subject = securityContextJwtExtractor.getJwt().getSubject();
        assert subject != null;
        final Optional<NexusAiUser> optionalUser = nexusAiUserRepository.findByKeycloakSubject(UUID.fromString(subject));
        return optionalUser.orElseThrow();
    }

    public boolean hasCurrentUserRole(final UserRole... roles) {
        final NexusAiUser currentUser = getCurrentUser();
        return Arrays.asList(roles).contains(currentUser.getRole());
    }

    private UUID getSubject(final Jwt jwt) {
        return UUID.fromString(
                Objects.requireNonNull(jwt.getSubject(), "Validated JWT must have a subject"));
    }
}
