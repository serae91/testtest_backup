package com.nexus_ai_gateway.backend.config;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.http.HttpHeaders;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.header;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.requestTo;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withSuccess;

class RestClientConfigTests {
    private final ApplicationContextRunner contextRunner =
            new ApplicationContextRunner().withUserConfiguration(RestClientConfig.class);

    @Test
    void createsOllamaClientWithoutAuthorizationHeader() {
        contextRunner.withPropertyValues(
                "llm.provider=ollama",
                "llm.ollama.api.base-url=http://localhost:11434"
        ).run(context -> {
            assertThat(context).hasSingleBean(RestClient.class);
            RestClient.Builder builder = context.getBean(RestClient.class).mutate();
            MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
            server.expect(requestTo("http://localhost:11434/test"))
                    .andExpect(request -> assertThat(request.getHeaders().containsHeader(HttpHeaders.AUTHORIZATION)).isFalse())
                    .andRespond(withSuccess());
            builder.build().get().uri("/test").retrieve().toBodilessEntity();
            server.verify();
        });
    }

    /*@Test
    void createsOpenAiClientWithBearerToken() {
        contextRunner.withPropertyValues(
                "llm.provider=openai",
                "llm.openai.api.base-url=https://example.com",
                "llm.openai.api.key=test-key"
        ).run(context -> {
            assertThat(context).hasSingleBean(RestClient.class);
            RestClient.Builder builder = context.getBean(RestClient.class).mutate();
            MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
            server.expect(requestTo("https://example.com/test"))
                    .andExpect(header(HttpHeaders.AUTHORIZATION, "Bearer test-key"))
                    .andRespond(withSuccess());
            builder.build().get().uri("/test").retrieve().toBodilessEntity();
            server.verify();
        });
    }*/

    @Test
    void createsNoClientWithoutProvider() {
        contextRunner.run(context -> assertThat(context).doesNotHaveBean(RestClient.class));
    }
}
