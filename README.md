# Introduction

A basic website for sharing games and organizing gaming sessions through a shared network.

## Docker Setup

To run the application, use the following Docker commands.

### Setup

Default:

```bash
docker compose up -d --build
```

Watch for source code changes:

```bash
docker compose up --build --watch
```

### Teardown

```bash
docker compose down
```

### Configuration

To run the database, copy the `.env.example` file to a `.env` file local to your machine.
Fill in the environment variables to your liking.
