package com.nexus_ai_gateway.backend.core.service;

import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;

import java.util.List;
import java.util.UUID;

import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class UserDeletionSchedulerTests {
    @Test
    void continuesWithOtherRequestsWhenOneFails() {
        JdbcTemplate jdbc = mock(JdbcTemplate.class);
        UserDeletionProcessor processor = mock(UserDeletionProcessor.class);
        UUID failed = UUID.randomUUID();
        UUID next = UUID.randomUUID();
        when(jdbc.queryForList("SELECT user_id FROM user_deletion_queue", UUID.class))
                .thenReturn(List.of(failed, next));
        doThrow(new IllegalStateException("Keycloak unavailable")).when(processor).process(failed);

        new UserDeletionScheduler(jdbc, processor).processPendingDeletions();

        verify(processor).process(next);
    }
}
