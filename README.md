# Containerized Microservices Application

This project showcases a lightweight multi-service Node.js stack orchestrated with Docker Compose. It includes:

- **Web service** – Node.js/Express server that renders a simple dashboard for tasks.
- **API service** – Node.js/Express/Mongoose REST API that exposes CRUD endpoints.
- **MongoDB** – standalone database container shared by the API service.

The services are fully isolated, communicate over an internal Docker network, and can be scaled or deployed independently.

## Prerequisites

- Docker Desktop or Docker Engine 20+
- Docker Compose v2 (bundled with recent Docker Desktop releases)

## Getting Started

1. Build and start all services:

   ```bash
   docker compose up --build
   ```

2. Open the web UI in your browser at [http://localhost:3000](http://localhost:3000).

   - The web service proxies requests to the API at `http://api:4000`.
   - The API talks to MongoDB at `mongodb://mongo:27017`.

3. Interact with the API directly:

   ```bash
   curl http://localhost:4000/health
   curl http://localhost:4000/tasks
   curl -X POST http://localhost:4000/tasks \
     -H "Content-Type: application/json" \
     -d '{"title":"Ship a feature","description":"Turn designs into reality"}'
   ```

When you are finished, press `Ctrl+C` in the terminal or run:

```bash
docker compose down
```

## Project Structure

```
services/
  api/   # REST API, connects to MongoDB
  web/   # Web UI, consumes the API
docker-compose.yml
```

Each service includes its own `Dockerfile` so you can deploy them separately or plug them into another orchestration platform (Kubernetes, ECS, etc.).

## Environment Configuration

Environment defaults are defined inside each service:

- `services/api/src/settings.js`: `API_PORT`, `MONGO_URI`, `MONGO_DB`
- `services/web/src/settings.js`: `WEB_PORT`, `API_BASE_URL`

Override them by passing environment variables in `docker-compose.yml` or when running containers manually.

## Extending The Stack

- Add more microservices by duplicating a service directory and wiring it into `docker-compose.yml`.
- Swap MongoDB for Postgres or another datastore by updating the API connection settings.
- Introduce automated tests or CI pipelines by adding appropriate npm scripts.

Feel free to adapt this baseline for your own modular, containerized deployments.
