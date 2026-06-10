# Fullstack React + Python + MySQL + Docker Website

This is a working starter fullstack website using:

- React + Vite frontend
- Python FastAPI backend
- MySQL database
- Docker Compose

## Requirements

Install Docker Desktop first.

## Run the project

```bash
docker compose up --build
```

Then open:

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API docs: http://localhost:8000/docs

## Database

The MySQL container runs on:

- Host: localhost
- Port: 3307
- Database: fullstack_db
- User: appuser
- Password: apppassword

Inside Docker, the backend connects to MySQL using the service name `mysql`.

## Useful commands

Stop containers:

```bash
docker compose down
```

Stop and delete database volume:

```bash
docker compose down -v
```

Rebuild:

```bash
docker compose up --build
```
