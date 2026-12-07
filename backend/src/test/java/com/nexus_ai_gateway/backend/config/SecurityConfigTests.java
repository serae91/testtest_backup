package com.nexus_ai_gateway.backend.config;

import org.junit.jupiter.api.Test;
import org.springframework.security.oauth2.jwt.Jwt;

import static org.assertj.core.api.Assertions.assertThat;

class SecurityConfigTests {
    @Test
    void acceptsOnlyUuidSubjects() {
        var validator = WebSecurityConfiguration.subjectValidator();
        Jwt valid = Jwt.withTokenValue("token").header("alg", "none")
                .subject("f0b98782-5398-4a47-b78c-7748385cfaca").build();
        Jwt missing = Jwt.withTokenValue("token").header("alg", "none").claim("iss", "issuer").build();
        Jwt invalid = Jwt.withTokenValue("token").header("alg", "none").subject("not-a-uuid").build();
        Jwt blank = Jwt.withTokenValue("token").header("alg", "none").subject("").build();

        assertThat(validator.validate(valid).hasErrors()).isFalse();
        assertThat(validator.validate(missing).hasErrors()).isTrue();
        assertThat(validator.validate(invalid).hasErrors()).isTrue();
        assertThat(validator.validate(blank).hasErrors()).isTrue();
    }
}
