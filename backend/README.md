# Backend

Start the local PostgreSQL database from the repository root:

```sh
docker compose up -d
```

The database listens on `localhost:55432`. Set `SPRING_AI_OPENAI_API_KEY` for
the existing OpenAI integration, then start the backend from this directory with
`./gradlew bootRun`. Flyway automatically applies migrations from
`src/main/resources/db/migration` on startup. The local database credentials are
for development only; override
`DATABASE_URL`, `DATABASE_USER`, and `DATABASE_PASSWORD` for other environments.

The database is stored in the `postgres_data` Docker volume. `docker compose down`
stops the database without removing its data; `docker compose down -v` deletes it.
