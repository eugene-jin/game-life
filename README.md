# Conway’s Game of Life / Игра «Жизнь»

[![build](https://img.shields.io/badge/build-make%20build-blue)](https://example.com) [![test](https://img.shields.io/badge/test-make%20test-green)](https://example.com)

**New contributors should be able to run everything under five minutes using the steps below.**
**Новые участники должны запустить проект менее чем за пять минут, следуя приведённым ниже шагам.**

## What it is / Что это
- **Conway’s Game of Life, Canvas UI** – pure simulation engine, UI controls, and renderer wired up through a React + TypeScript + Vite scaffold that keeps the logic, state, and view layers clearly separated for easy reasoning and testing.
- **Игра «Жизнь» Конвея в Canvas-интерфейсе** – отдельно вынесены движок, состояние и слой визуализации внутри проекта на React + TypeScript + Vite, чтобы проще понимать и тестировать каждую часть.

## Requirements / Требования
- Docker (desktop or daemon)
- Docker Compose (if your Docker client needs the plug-in)
- Docker (десктоп или демон)
- Docker Compose (если ваш клиент Docker требует плагин)

## Quick start / Быстрый старт
1. `make up` – builds the production bundle with `docker compose up -d --build` and publishes nginx on port `8880`.  
   `make up` – собирает релизный бандл (`docker compose up -d --build`) и открывает nginx на порту `8880`.
2. Visit `http://localhost:8880/` and use `/health` to verify the static health check.  
   Перейдите на `http://localhost:8880/`, а `/health` служит для проверки здоровья.
3. `make down` – stops and removes the containers when done.  
   `make down` – останавливает и удаляет контейнеры.

## Dev mode / Режим разработки
- `make dev` – launches Vite in dev mode with HMR on `0.0.0.0:8880`.  
- `make dev` – запускает Vite с HMR на `0.0.0.0:8880` для быстрого редактирования.

## Tests & lint / Тесты и линтинг
- `make test` – runs the Vitest suite covering the engine logic.  
- `make lint` – enforces repository lint rules (`npm run lint`).  
- `make test` – запускает Vitest для проверок движка.  
- `make lint` – выполняет линтинг (`npm run lint`).

## Ports & health / Порты и здоровье
- Application: `http://localhost:8880/` (Docker publishes on host port `8880`).  
- Health: `http://localhost:8880/health` (static success response baked in the build).  
- Приложение: `http://localhost:8880/` (Docker открывает порт `8880`).  
- Здоровье: `http://localhost:8880/health` (статический ответ, встроенный в сборку).

## Troubleshooting / Устранение проблем
- **Port busy** – stop the conflicting service or change the `ports` mapping in `docker-compose.yml`, then rerun `make down`/`make up`.  
- **Rebuild cache** – use `docker compose build --no-cache` (or `make up`, which rebuilds before starting) if stale artifacts persist.  
- **Занят порт** – остановите сервис или поправьте `ports` в `docker-compose.yml`, затем снова `make down`/`make up`.  
- **Сброс кеша** – выполните `docker compose build --no-cache` (или `make up`, который всегда пересобирает) при подозрении на устаревшие артефакты.

## Architecture at a glance / Архитектура поверхностно
- **Engine / Движок** – pure TypeScript simulation logic that evaluates the Game of Life rules on a two-dimensional grid; it stays free of DOM APIs so it can be tested in isolation.  
- **State / Состояние** – central store tracks the current grid, generation speed, grid size, and zoom level, persisting the last session in `localStorage`.  
- **UI / Интерфейс** – React controls for play/pause, step, random fill, grid presets, sliders, and pattern buttons that feed the engine/state layers.  
- **Render / Визуализация** – Canvas renderer draws pixels per cell, honors the current zoom, and immediately mirrors edits done via the UI mouse events.

## Release Criteria v1.0 / Критерии релиза v1.0
- [x] Core features covered by automated tests, linting, and build pipelines. / Основные фичи прошли тесты, линтинг и сборку.  
- [x] Production Docker image available on port `8880` with `/health`. / Docker-образ для продакшена доступен на порту `8880` с `/health`.  
- [x] README explains quick start, dev mode, ports, and troubleshooting in English and Russian. / README описывает быстрый старт, режим разработки, порты и устранение проблем на английском и русском.

