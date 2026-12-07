package com.nexus_ai_gateway.backend.core.service;

public interface LlmService {
    <T> T getStructuredOutput(String prompt, Class<T> outputClass);
}
