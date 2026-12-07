package com.nexus_ai_gateway.backend.keycloak;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;

import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class KeycloakAdminClientTests {
    @Test
    void deletesOnlyKeycloakUsersMissingFromTheApplicationDatabase() {
        KeycloakUsersApi usersApi = mock(KeycloakUsersApi.class);
        NexusAiUserRepository repository = mock(NexusAiUserRepository.class);
        UUID registeredSubject = UUID.randomUUID();
        UUID orphanedSubject = UUID.randomUUID();
        when(repository.findAllKeycloakSubjects()).thenReturn(List.of(registeredSubject));
        when(usersApi.getUsers(0, 100, false)).thenReturn(List.of(
                new KeycloakUser(registeredSubject.toString(), "registered", null),
                new KeycloakUser(orphanedSubject.toString(), "orphaned", null)));

        new KeycloakAdminClient(usersApi, repository).deleteOrphanedUsers();

        verify(usersApi, never()).deleteUser(registeredSubject.toString());
        verify(usersApi).deleteUser(orphanedSubject.toString());
    }
}
