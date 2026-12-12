package com.nexus_ai_gateway.backend.core.repository;

import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.Lock;
import jakarta.persistence.LockModeType;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface NexusAiUserRepository extends JpaRepository<NexusAiUser, UUID> {
    Optional<NexusAiUser> findByKeycloakSubject(final UUID keycloakSubject);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select u from NexusAiUser u where u.id = :id")
    Optional<NexusAiUser> findByIdForUpdate(UUID id);

    @Query("select u.keycloakSubject from NexusAiUser u")
    List<UUID> findAllKeycloakSubjects();
}
