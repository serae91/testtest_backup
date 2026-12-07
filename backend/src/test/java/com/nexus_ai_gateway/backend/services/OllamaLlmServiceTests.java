package com.nexus_ai_gateway.backend.services;

import com.nexus_ai_gateway.backend.core.service.LlmService;
import com.nexus_ai_gateway.backend.core.service.OllamaLlmService;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.http.MediaType;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import tools.jackson.databind.json.JsonMapper;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.content;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.method;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.requestTo;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withServerError;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withSuccess;
import static org.springframework.http.HttpMethod.POST;

class OllamaLlmServiceTests {
    private final RestClient.Builder builder = RestClient.builder().baseUrl("http://localhost:11434");
    private final MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
    private final OllamaLlmService service = new OllamaLlmService(builder.build(), JsonMapper.builder().build(), "llama3.1");

    record Result(String answer) {
    }

    @Test
    void sendsPromptAndParsesStructuredResponse() {
        server.expect(requestTo("http://localhost:11434/api/generate"))
                .andExpect(method(POST))
                .andExpect(content().json("""
                        {"model":"llama3.1","prompt":"hello","format":"json","stream":false}
                        """))
                .andRespond(withSuccess("""
                        {"response":"{\\"answer\\":\\"yes\\"}"}
                        """, MediaType.APPLICATION_JSON));

        assertThat(service.getStructuredOutput("hello", Result.class)).isEqualTo(new Result("yes"));
        server.verify();
    }

    @Test
    void reportsInvalidModelOutput() {
        server.expect(requestTo("http://localhost:11434/api/generate"))
                .andRespond(withSuccess("""
                        {"response":"not json"}
                        """, MediaType.APPLICATION_JSON));

        assertThatThrownBy(() -> service.getStructuredOutput("hello", Result.class))
                .isInstanceOf(tools.jackson.core.JacksonException.class);
        server.verify();
    }

    @Test
    void reportsHttpErrors() {
        server.expect(requestTo("http://localhost:11434/api/generate"))
                .andRespond(withServerError());

        assertThatThrownBy(() -> service.getStructuredOutput("hello", Result.class))
                .isInstanceOf(RestClientResponseException.class);
        server.verify();
    }

    @Test
    void activatesOnlyForOllama() {
        var runner = new ApplicationContextRunner().withUserConfiguration(OllamaLlmService.class);
        runner.run(context -> assertThat(context).doesNotHaveBean(LlmService.class));
        runner.withPropertyValues("llm.provider=ollama")
                .withBean(RestClient.class, builder::build)
                .withBean(tools.jackson.databind.ObjectMapper.class, () -> JsonMapper.builder().build())
                .run(context -> assertThat(context).hasSingleBean(LlmService.class));
    }
}
