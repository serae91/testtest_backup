# Backend

Start the local PostgreSQL database from the repository root:

```sh
docker compose up -d
```

The database listens on `localhost:5432`. Set `SPRING_AI_OPENAI_API_KEY` for
the existing OpenAI integration, then start the backend from this directory with
`./gradlew bootRun`. Flyway automatically applies migrations from
`src/main/resources/db/migration` on startup. The local database credentials are
for development only; override
`DATABASE_URL`, `DATABASE_USER`, and `DATABASE_PASSWORD` for other environments.

The database is stored in the `postgres_data` Docker volume. `docker compose down`
stops the database without removing its data; `docker compose down -v` deletes it.

## JWT authentication

The backend accepts access tokens whose `sub` claim is a UUID. Tokens with a
missing or invalid subject are rejected as unauthorized. Keycloak must include
the backend audience in the token; configure it with `JWT_AUDIENCES` (default
`nexus-backend`). The health and Prometheus actuator endpoints are public;
other actuator endpoints require a valid token and a user with the `ADMIN`
role in the backend database. Other API endpoints require a valid token.

## REST client configuration

The optional `RestClient` is enabled by setting `LLM_PROVIDER` to `ollama` or
`openai`. Set `LLM_OLLAMA_API_BASE_URL` for Ollama, or
`LLM_OPENAI_API_BASE_URL` and `LLM_OPENAI_API_KEY` for OpenAI. For example:

```sh
export LLM_PROVIDER=ollama
export LLM_OLLAMA_API_BASE_URL=http://localhost:11434
```

These settings configure the REST client only, not the existing Spring AI
OpenAI integration. Never commit API keys to the repository.

With `LLM_PROVIDER=ollama`, `OllamaLlmService` uses the local model `llama3.1`
by default. Set `LLM_OLLAMA_MODEL` to use another installed model. This service
is separate from Spring AI's OpenAI integration and does not provide an HTTP
endpoint by itself.
