package com.nexus_ai_gateway.backend.api;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.RestController;

@RestController
@PreAuthorize("@nexusAiUserService.hasCurrentUserRole('ADMIN')")
public class AdminController {
}
