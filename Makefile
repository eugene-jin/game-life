.PHONY: dev build test lint up down smoke

dev:
	npm run dev -- --host 0.0.0.0 --port 5173

build:
	npm run build

test:
	npm test

lint:
	npm run lint

up:
	docker compose up -d --build

down:
	docker compose down

smoke:
	curl -fsS http://localhost:8080/health
	curl -fsS http://localhost:8080/
