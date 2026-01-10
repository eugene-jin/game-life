.PHONY: dev build test lint

dev:
	npm run dev -- --host 0.0.0.0 --port 5173

build:
	npm run build

test:
	npm test

lint:
	npm run lint
