package com.nexus_ai_gateway.backend.keycloak;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;

import java.util.ArrayList;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class KeycloakAdminClient {
    private static final int PAGE_SIZE = 100;

    private final KeycloakUsersApi usersApi;
    private final NexusAiUserRepository nexusAiUserRepository;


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

    public void deleteUser(final String keycloakUserId) {
        try {
            usersApi.deleteUser(keycloakUserId);
            log.info("Keycloak user {} deleted", keycloakUserId);
        } catch (HttpClientErrorException.NotFound ex) {
            log.info("Keycloak user {} no longer exists", keycloakUserId);
        }
    }
}
