package com.nexus_ai_gateway.backend.core.service;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;

@Service
class SecurityContextJwtExtractor {
    Jwt getJwt() {
        final Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        assert authentication != null;

        final Object jwt = authentication.getPrincipal();
        if (jwt instanceof Jwt) {
            return (Jwt) jwt;
        }
        throw new IllegalArgumentException("No JWT found in context.");
    }
}
