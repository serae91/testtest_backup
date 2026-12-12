package com.nexus_ai_gateway.backend.core.service;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.UserRole;
import com.nexus_ai_gateway.backend.keycloak.KeycloakAdminClient;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserDeletionProcessor {
    private final JdbcTemplate jdbcTemplate;
    private final NexusAiUserRepository userRepository;
    private final KeycloakAdminClient keycloakAdminClient;

    @Transactional
    public void process(UUID userId) {
        var subjects = jdbcTemplate.query("""
                SELECT keycloak_subject FROM user_deletion_queue
                WHERE user_id = ? FOR UPDATE SKIP LOCKED
                """, (rs, row) -> rs.getObject("keycloak_subject", UUID.class), userId);
        if (subjects.isEmpty()) {
            return;
        }

        UUID subject = subjects.getFirst();
        var user = userRepository.findByIdForUpdate(userId);
        if (user.isPresent()) {
            if (user.get().getRole() == UserRole.ADMIN) {
                log.warn("Cancelling deletion of user {} because the user is an admin", userId);
                jdbcTemplate.update("DELETE FROM user_deletion_queue WHERE user_id = ?", userId);
                return;
            }
            if (!subject.equals(user.get().getKeycloakSubject())) {
                throw new IllegalStateException("Keycloak subject changed for user " + userId);
            }
        }

        keycloakAdminClient.deleteUser(subject.toString());
        user.ifPresent(userRepository::delete);
        jdbcTemplate.update("DELETE FROM user_deletion_queue WHERE user_id = ?", userId);
    }
}
