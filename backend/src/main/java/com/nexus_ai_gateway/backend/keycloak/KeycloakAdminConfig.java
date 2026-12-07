package com.nexus_ai_gateway.backend.keycloak;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.oauth2.client.AuthorizedClientServiceOAuth2AuthorizedClientManager;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientManager;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientProviderBuilder;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.oauth2.client.web.client.support.OAuth2RestClientHttpServiceGroupConfigurer;
import org.springframework.web.service.registry.ImportHttpServices;

@Configuration
@ImportHttpServices(group = KeycloakAdminConfig.GROUP, types = KeycloakUsersApi.class)
class KeycloakAdminConfig {
    static final String GROUP = "keycloak-admin-api";
    static final String REGISTRATION_ID = "keycloak-user-manager";


    @Bean
    OAuth2AuthorizedClientManager keycloakAdminClientManager(
            final ClientRegistrationRepository registrations,
            final OAuth2AuthorizedClientService clientService
    ) {
        final AuthorizedClientServiceOAuth2AuthorizedClientManager manager = new AuthorizedClientServiceOAuth2AuthorizedClientManager(registrations, clientService);
        manager.setAuthorizedClientProvider(OAuth2AuthorizedClientProviderBuilder.builder().clientCredentials().build());
        return manager;
    }

    @Bean
    OAuth2RestClientHttpServiceGroupConfigurer keycloakAdminGroupConfigurer(
            final OAuth2AuthorizedClientManager keycloakAdminClientManager
    ) {
        return OAuth2RestClientHttpServiceGroupConfigurer.from(keycloakAdminClientManager);
    }
}
