package com.nexus_ai_gateway.backend.services;

public interface LlmService {
    <T> T getStructuredOutput(String prompt, Class<T> outputClass);
}
