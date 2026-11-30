# Migrate a stateless Val Town HTTP endpoint

**Step-by-step guide:** [gregale.dev/articles/migrate-val-town-http-to-gregale](https://gregale.dev/articles/migrate-val-town-http-to-gregale).

## Run locally

Run with Bun from the repository root:

```sh
bun install --frozen-lockfile
PORT=8080 bun run start
```

In another terminal, confirm the response behavior:

```sh
curl -fsS http://localhost:8080/greet/world
curl -sS -i http://localhost:8080/not-found
```

Expect `{"message":"Hello, world!"}` with 200 and `404 Not Found` with 404. Compare both against your original Val Town app before changing callers. This fixture covers only public stateless HTTP, not cron, storage, SQLite, email, or existing private endpoints.
