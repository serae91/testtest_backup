package com.nexus_ai_gateway.backend.keycloak;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
class KeycloakAdminClient {
    private static final int PAGE_SIZE = 100;

    private final KeycloakUsersApi usersApi;
    private final NexusAiUserRepository nexusAiUserRepository;

    void deleteOrphanedUsers() {
        final List<KeycloakUser> users = getAllUsers();
        final Set<UUID> keycloakSubjects = new HashSet<>(nexusAiUserRepository.findAllKeycloakSubjects());
        final List<KeycloakUser> orphanedUsers = users.stream()
                .filter(user -> isOrphaned(user, keycloakSubjects))
                .toList();

        orphanedUsers.forEach(user -> deleteUser(user.id()));
        log.info("Keycloak cleanup completed: {} users checked, {} orphaned users removed",
                users.size(), orphanedUsers.size());
    }

    private List<KeycloakUser> getAllUsers() {
        final List<KeycloakUser> users = new ArrayList<>();
        int first = 0;
        while (true) {
            final List<KeycloakUser> page = usersApi.getUsers(first, PAGE_SIZE, false);
            users.addAll(page);
            if (page.size() < PAGE_SIZE) {
                return users;
            }
            first += page.size();
        }
    }

    private boolean isOrphaned(final KeycloakUser user, final Set<UUID> keycloakSubjects) {
        if (user.id() == null) {
            return false;
        }
        try {
            return !keycloakSubjects.contains(UUID.fromString(user.id()));
        } catch (IllegalArgumentException ex) {
            log.warn("Skipping Keycloak user with non-UUID id {}", user.id());
            return false;
        }
    }

    private void deleteUser(final String keycloakUserId) {
        try {
            usersApi.deleteUser(keycloakUserId);
            log.info("Keycloak user {} deleted", keycloakUserId);
        } catch (HttpClientErrorException.NotFound ex) {
            log.info("Keycloak user {} no longer exists", keycloakUserId);
        }
    }
}
