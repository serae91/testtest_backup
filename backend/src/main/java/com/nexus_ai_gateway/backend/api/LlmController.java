package com.nexus_ai_gateway.backend.api;

import com.nexus_ai_gateway.backend.core.service.LlmService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tools.jackson.databind.JsonNode;

@RestController
@RequestMapping("/llm")
@RequiredArgsConstructor
public class LlmController {
    private final LlmService llmService;

    @PostMapping(path = "/ask", consumes = "text/plain")
    public JsonNode ask(@RequestBody String prompt) {
        return llmService.getStructuredOutput(prompt, JsonNode.class);
    }
}
