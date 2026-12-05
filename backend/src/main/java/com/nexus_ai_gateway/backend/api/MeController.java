package com.nexus_ai_gateway.backend.api;

import com.nexus_ai_gateway.backend.core.service.NexusAiUserService;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.NexusAiUserMapper;
import com.nexus_ai_gateway.backend.domain.nexusaiuser.UserResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/me")
@RequiredArgsConstructor
class MeController {
    private final NexusAiUserService userService;

    @PostMapping("/sync")
    public UserResponse sync(@AuthenticationPrincipal Jwt jwt) {
        return NexusAiUserMapper.getUserResponse(userService.getOrCreate(jwt));
    }

    @GetMapping
    public UserResponse me(@AuthenticationPrincipal Jwt jwt) {
        return NexusAiUserMapper.getUserResponse(userService.getCurrentUser(jwt));
    }
}
