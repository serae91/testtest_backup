package com.nexus_ai_gateway.backend.keycloak;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.web.client.HttpClientErrorException;

import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;

class KeycloakAdminClientDeletionTests {
    private final KeycloakUsersApi api = mock(KeycloakUsersApi.class);
    private final KeycloakAdminClient client = new KeycloakAdminClient(api, mock(NexusAiUserRepository.class));

    @Test
    void treatsAlreadyDeletedUserAsSuccess() {
        doThrow(HttpClientErrorException.create(HttpStatus.NOT_FOUND, "Not Found",
                HttpHeaders.EMPTY, null, null)).when(api).deleteUser("user");

        assertThatCode(() -> client.deleteUser("user")).doesNotThrowAnyException();
    }

    @Test
    void propagatesOtherFailures() {
        doThrow(HttpClientErrorException.create(HttpStatus.FORBIDDEN, "Forbidden",
                HttpHeaders.EMPTY, null, null)).when(api).deleteUser("user");

        assertThatThrownBy(() -> client.deleteUser("user"))
                .isInstanceOf(HttpClientErrorException.Forbidden.class);
    }
}
