package com.nexus_ai_gateway.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.web.client.RestClient;

@Configuration
class RestClientConfig {

    @Bean
    @ConditionalOnProperty(prefix = "llm", name = "provider", havingValue = "ollama")
    RestClient ollamaRestClient(@Value("${llm.ollama.api.base-url}") String baseUrl) {
        return RestClient.builder().baseUrl(baseUrl).build();
    }

    /*@Bean
    @ConditionalOnProperty(prefix = "llm", name = "provider", havingValue = "openai")
    RestClient openAiRestClient(
            @Value("${llm.openai.api.base-url}") String baseUrl,
            @Value("${llm.openai.api.key}") String apiKey) {
        return RestClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .build();
    }*/
}
