package com.nexus_ai_gateway.backend.core.service;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUser;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.UserRole;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class NexusAiUserDeletionTests {
    private final NexusAiUserRepository repository = mock(NexusAiUserRepository.class);
    private final JdbcTemplate jdbc = mock(JdbcTemplate.class);
    private final NexusAiUserService service = new NexusAiUserService(
            repository, mock(SecurityContextJwtExtractor.class), jdbc);

    @Test
    void queuesNormalUserWithoutDeletingIt() {
        UUID userId = UUID.randomUUID();
        UUID subject = UUID.randomUUID();
        NexusAiUser user = NexusAiUser.builder().keycloakSubject(subject).role(UserRole.USER).build();
        when(repository.findById(userId)).thenReturn(Optional.of(user));

        service.delete(userId);

        verify(jdbc).update(anyString(), eq(userId), eq(subject));
        verify(repository, never()).delete(user);
    }

    @Test
    void neverQueuesAnAdmin() {
        UUID userId = UUID.randomUUID();
        NexusAiUser admin = NexusAiUser.builder().role(UserRole.ADMIN).build();
        when(repository.findById(userId)).thenReturn(Optional.of(admin));

        assertThatThrownBy(() -> service.delete(userId)).isInstanceOf(IllegalArgumentException.class);
        verify(jdbc, never()).update(anyString(), eq(userId), eq(admin.getKeycloakSubject()));
        verify(repository, never()).delete(admin);
    }
}
