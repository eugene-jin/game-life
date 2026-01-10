# Conway's Game of Life

Vite + React + TypeScript scaffold that separates the simulation engine, renderer, UI, and state layers, along with a test suite powered by Vitest.

## UI features

- **Canvas painting** – click or click-and-drag on the simulation canvas to draw cells (left button paints alive; right button erases). Edits apply immediately even while the simulation is running, and the renderer keeps the pixel grid with no wrapping at the edges.
- **Controls** – start/pause, step, clear, and random fill (density ~0.2–0.35) live beside a speed slider (ms per tick), a zoom slider for cell size, and a grid-size selector for the 50×30 / 100×60 / 150×90 presets.
- **Patterns** – dedicated buttons load the Glider, Pulsar, or Gosper Glider Gun centered in the current grid.
- **Reset & persistence** – the app automatically stores the current grid, grid size, zoom, and speed in `localStorage`. Pressing “Reset to default” clears storage, reverts to the default preset, and seeds the Glider pattern.

## Running locally

Use the Makefile helpers to keep commands consistent:

1. `make dev` – runs `npm run dev -- --host 0.0.0.0 --port 8880` for local development with HMR.
2. `make build` – compiles TypeScript and bundles the app with `npm run build`.
3. `make test` – runs the Vitest suite (`npm test`) covering the pure engine logic.
4. `make lint` – enforces lint rules via `npm run lint`.

Each Make target can be run directly (`make dev`, `make build`, etc.) or by invoking the underlying npm script if you prefer.

## Docker

Use the containerized workflow when you want a production-like build (Node runs only during the build stage and the runtime is minimal nginx). The health endpoint at `http://localhost:8880/health` is a static file baked into the build.

1. `make up` – builds the app via Docker (`docker compose up -d --build`) and exposes it on port `8880`.
2. `make down` – stops/removes the container set (`docker compose down`).
3. `make smoke` – verifies both `/health` and `/` respond (`curl -fsS http://localhost:8880/health` followed by `curl -fsS http://localhost:8880/`).

### Troubleshooting

- If port `8880` is already in use, stop the conflicting service or edit the `ports` mapping in `docker-compose.yml` and rerun `make down`/`make up`.
- After dependency changes or if the image seems stale, force a rebuild with `docker compose build --no-cache` (or simply `make up` which already rebuilds) before running `make smoke`.
