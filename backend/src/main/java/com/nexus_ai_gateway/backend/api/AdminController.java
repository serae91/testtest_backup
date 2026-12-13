package com.nexus_ai_gateway.backend.api;

import com.nexus_ai_gateway.backend.core.service.NexusAiUserService;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.UserResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/admin")
@PreAuthorize("@nexusAiUserService.hasCurrentUserRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {
    private final NexusAiUserService userService;

    @GetMapping("/users")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public Page<UserResponse> getPaginatedUsers(@PageableDefault(size = 20) Pageable pageable) {
        return userService.getPaginatedUsers(pageable);
    }

    @DeleteMapping("/users/{userId}")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void deleteUser(@PathVariable final UUID userId) {
        userService.delete(userId);
    }
}
