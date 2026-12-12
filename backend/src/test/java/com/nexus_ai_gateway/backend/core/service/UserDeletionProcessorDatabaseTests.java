package com.nexus_ai_gateway.backend.core.service;

import com.nexus_ai_gateway.backend.core.repository.NexusAiUserRepository;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUser;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.UserRole;
import com.nexus_ai_gateway.backend.keycloak.KeycloakAdminClient;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;
import org.flywaydb.core.Flyway;
import org.flywaydb.core.api.MigrationVersion;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.springframework.transaction.support.TransactionTemplate;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@EnabledIfEnvironmentVariable(named = "USER_DELETION_TEST_JDBC_URL", matches = ".+")
class UserDeletionProcessorDatabaseTests {
    private JdbcTemplate jdbc;
    private TransactionTemplate transactions;
    private NexusAiUserRepository repository;
    private KeycloakAdminClient keycloak;
    private UserDeletionProcessor processor;
    private final UUID userId = UUID.randomUUID();
    private final UUID subject = UUID.randomUUID();
    private NexusAiUser user;

    @BeforeEach
    void setUp() {
        var dataSource = new DriverManagerDataSource(
                System.getenv("USER_DELETION_TEST_JDBC_URL"), "deletion_test", "deletion_test");
        jdbc = new JdbcTemplate(dataSource);
        transactions = new TransactionTemplate(new DataSourceTransactionManager(dataSource));
        jdbc.execute("CREATE TABLE IF NOT EXISTS user_deletion_queue (user_id UUID PRIMARY KEY, keycloak_subject UUID NOT NULL)");
        jdbc.execute("CREATE TABLE IF NOT EXISTS deletion_test_users (id UUID PRIMARY KEY)");
        jdbc.update("DELETE FROM user_deletion_queue");
        jdbc.update("DELETE FROM deletion_test_users");
        jdbc.update("INSERT INTO user_deletion_queue VALUES (?, ?)", userId, subject);
        jdbc.update("INSERT INTO deletion_test_users VALUES (?)", userId);

        repository = mock(NexusAiUserRepository.class);
        keycloak = mock(KeycloakAdminClient.class);
        user = NexusAiUser.builder().keycloakSubject(subject).role(UserRole.USER).build();
        when(repository.findByIdForUpdate(userId)).thenReturn(Optional.of(user));
        doAnswer(invocation -> {
            jdbc.update("DELETE FROM deletion_test_users WHERE id = ?", userId);
            return null;
        }).when(repository).delete(user);
        processor = new UserDeletionProcessor(jdbc, repository, keycloak);
    }

    @Test
    void retainsRequestWhenKeycloakFailsAndRetries() {
        doThrow(new IllegalStateException("Keycloak unavailable")).doNothing()
                .when(keycloak).deleteUser(subject.toString());

        assertThatThrownBy(() -> transactions.executeWithoutResult(status -> processor.process(userId)))
                .isInstanceOf(IllegalStateException.class);
        assertRows(1);

        transactions.executeWithoutResult(status -> processor.process(userId));
        assertRows(0);
        verify(keycloak, times(2)).deleteUser(subject.toString());
    }

    @Test
    void retainsRequestWhenDatabaseTransactionRollsBackAfterKeycloakDeletion() {
        transactions.executeWithoutResult(status -> {
            processor.process(userId);
            status.setRollbackOnly();
        });
        assertRows(1);

        transactions.executeWithoutResult(status -> processor.process(userId));
        assertRows(0);
        verify(keycloak, times(2)).deleteUser(subject.toString());
    }

    @Test
    void cancelsRequestIfUserWasPromotedToAdmin() {
        user.setRole(UserRole.ADMIN);

        transactions.executeWithoutResult(status -> processor.process(userId));

        assertThat(jdbc.queryForObject("SELECT count(*) FROM user_deletion_queue", Integer.class)).isZero();
        assertThat(jdbc.queryForObject("SELECT count(*) FROM deletion_test_users", Integer.class)).isEqualTo(1);
        verify(keycloak, never()).deleteUser(subject.toString());
    }

    @Test
    void migrationRunsOnAnExistingNonEmptySchema() {
        jdbc.execute("CREATE SCHEMA deletion_migration_test");
        try {
            jdbc.execute("CREATE TABLE deletion_migration_test.existing_table (id INT)");
            Flyway.configure()
                    .dataSource(System.getenv("USER_DELETION_TEST_JDBC_URL"), "deletion_test", "deletion_test")
                    .schemas("deletion_migration_test")
                    .baselineOnMigrate(true)
                    .baselineVersion(MigrationVersion.fromVersion("0"))
                    .load()
                    .migrate();
            assertThat(jdbc.queryForObject("""
                    SELECT count(*) FROM information_schema.tables
                    WHERE table_schema = 'deletion_migration_test' AND table_name = 'user_deletion_queue'
                    """, Integer.class)).isEqualTo(1);
        } finally {
            jdbc.execute("DROP SCHEMA deletion_migration_test CASCADE");
        }
    }

    private void assertRows(int expected) {
        assertThat(jdbc.queryForObject("SELECT count(*) FROM user_deletion_queue", Integer.class)).isEqualTo(expected);
        assertThat(jdbc.queryForObject("SELECT count(*) FROM deletion_test_users", Integer.class)).isEqualTo(expected);
    }
}
