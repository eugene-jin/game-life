# Conway's Game of Life

Vite + React + TypeScript scaffold that separates the simulation engine, renderer, UI, and state layers, along with a test suite powered by Vitest.

## Running locally

Use the Makefile helpers to keep commands consistent:

1. `make dev` – runs `npm run dev -- --host 0.0.0.0 --port 5173` for local development with HMR.
2. `make build` – compiles TypeScript and bundles the app with `npm run build`.
3. `make test` – runs the Vitest suite (`npm test`) covering the pure engine logic.
4. `make lint` – enforces lint rules via `npm run lint`.

Each Make target can be run directly (`make dev`, `make build`, etc.) or by invoking the underlying npm script if you prefer.

## Docker

Use the containerized workflow when you want a production-like build (Node runs only during the build stage and the runtime is minimal nginx). The health endpoint at `http://localhost:8080/health` is a static file baked into the build.

1. `make up` – builds the app via Docker (`docker compose up -d --build`) and exposes it on port `8080`.
2. `make down` – stops/removes the container set (`docker compose down`).
3. `make smoke` – verifies both `/health` and `/` respond (`curl -fsS http://localhost:8080/health` followed by `curl -fsS http://localhost:8080/`).

### Troubleshooting

- If port `8080` is already in use, stop the conflicting service or edit the `ports` mapping in `docker-compose.yml` and rerun `make down`/`make up`.
- After dependency changes or if the image seems stale, force a rebuild with `docker compose build --no-cache` (or simply `make up` which already rebuilds) before running `make smoke`.
