package com.nexus_ai_gateway.backend.api;

import com.nexus_ai_gateway.backend.core.service.LlmService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import tools.jackson.databind.JsonNode;

@RestController
public class LlmController {
    private final LlmService llmService;

    public LlmController(LlmService llmService) {
        this.llmService = llmService;
    }

    @PostMapping(path = "/llm", consumes = "text/plain")
    public JsonNode ask(@RequestBody String prompt) {
        return llmService.getStructuredOutput(prompt, JsonNode.class);
    }
}
