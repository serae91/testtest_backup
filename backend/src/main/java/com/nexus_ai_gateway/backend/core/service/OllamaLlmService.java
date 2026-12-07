package com.nexus_ai_gateway.backend.core.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.ObjectMapper;

@Service
@ConditionalOnProperty(name = "llm.provider", havingValue = "ollama")
public class OllamaLlmService implements LlmService {
    private final RestClient ollamaRestClient;
    private final ObjectMapper objectMapper;
    private final String model;

    public OllamaLlmService(RestClient ollamaRestClient, ObjectMapper objectMapper,
                            @Value("${llm.ollama.model:llama3.1}") String model) {
        this.ollamaRestClient = ollamaRestClient;
        this.objectMapper = objectMapper;
        this.model = model;
    }

    @Override
    public <T> T getStructuredOutput(String prompt, Class<T> outputClass) {
        var request = new OllamaGenerateRequest(model, prompt, "json", false);
        var response = ollamaRestClient.post()
                .uri("/api/generate")
                .body(request)
                .retrieve()
                .body(OllamaGenerateResponse.class);
        if (response == null) {
            return null;
        }
        if (response.response() == null) {
            throw new IllegalStateException("Ollama response is missing the response field");
        }
        return objectMapper.readValue(response.response(), outputClass);
    }

    private record OllamaGenerateRequest(String model, String prompt, String format, boolean stream) {
    }

    private record OllamaGenerateResponse(String response) {
    }
}
