package com.nexus_ai_gateway.backend.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "users")
public class NexusAiUser extends BaseEntity {
    String firstName;
    String lastName;
    @Column(unique = true)
    String username;
    @Column(unique = true)
    String email;
}
