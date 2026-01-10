# Conway's Game of Life

Vite + React + TypeScript scaffold that separates the simulation engine, renderer, UI, and state layers, along with a test suite powered by Vitest.

## Running locally

Use the Makefile helpers to keep commands consistent:

1. `make dev` – runs `npm run dev -- --host 0.0.0.0 --port 5173` for local development with HMR.
2. `make build` – compiles TypeScript and bundles the app with `npm run build`.
3. `make test` – runs the Vitest suite (`npm test`) covering the pure engine logic.
4. `make lint` – enforces lint rules via `npm run lint`.

Each Make target can be run directly (`make dev`, `make build`, etc.) or by invoking the underlying npm script if you prefer.
