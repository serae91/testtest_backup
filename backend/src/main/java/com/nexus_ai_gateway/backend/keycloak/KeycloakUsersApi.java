package com.nexus_ai_gateway.backend.keycloak;

import org.springframework.security.oauth2.client.annotation.ClientRegistrationId;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.service.annotation.DeleteExchange;
import org.springframework.web.service.annotation.GetExchange;
import org.springframework.web.service.annotation.HttpExchange;

import java.util.List;
import java.util.Map;

record KeycloakUser(
        String id,
        String username,
        Map<String, List<String>> attributes
) {
}

@HttpExchange("/users")
@ClientRegistrationId(KeycloakAdminConfig.REGISTRATION_ID)
interface KeycloakUsersApi {
    @GetExchange
    List<KeycloakUser> getUsers(
            @RequestParam("first") int first,
            @RequestParam("max") int max,
            @RequestParam("briefRepresentation") boolean briefRepresentation
    );

    @DeleteExchange("/{id}")
    void deleteUser(
            @PathVariable("id") String id
    );
}
