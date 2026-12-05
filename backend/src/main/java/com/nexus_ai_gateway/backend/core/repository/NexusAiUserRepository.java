package com.nexus_ai_gateway.backend.core.repository;

import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface NexusAiUserRepository extends JpaRepository<NexusAiUser, UUID> {
    Optional<NexusAiUser> findByKeycloakSubject(final UUID keycloakSubject);
}
