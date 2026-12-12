package com.nexus_ai_gateway.backend.core.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
class UserDeletionScheduler {
    private final JdbcTemplate jdbcTemplate;
    private final UserDeletionProcessor processor;

    @Scheduled(fixedDelay = 60000)
    void processPendingDeletions() {
        for (UUID userId : jdbcTemplate.queryForList(
                "SELECT user_id FROM user_deletion_queue", UUID.class)) {
            try {
                processor.process(userId);
            } catch (RuntimeException ex) {
                log.error("User deletion failed for {}; it will be retried", userId, ex);
            }
        }
    }
}
