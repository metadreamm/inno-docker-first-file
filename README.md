# Steam About UI Test (Selenium + Node.js + Docker)

This project runs a simple Selenium UI test (Steam → About page) fully in Docker: one container provides Selenium + Chrome, and another container runs the Node.js test and connects to Selenium via Remote WebDriver.

## Project files

- `Dockerfile` — builds the image for the test runner (Node.js + dependencies).
- `compose.yaml` — starts 2 services: `selenium` and `tests`.
- `steam-about.test.js` — the UI test.
- `wait-for-selenium.js` — waits until Selenium is ready before running the test.
- `package.json`, `package-lock.json` — Node.js dependencies.

## Prerequisites

- Docker Desktop installed (including Docker Compose).
  Quick check:
  ```bash
  docker --version
  docker compose version

## Run

Open a terminal in the project folder (where `compose.yaml` is located) and run:

```bash
docker compose up --build --abort-on-container-exit --exit-code-from tests
```
## Stop and clean up

After the test run (or after stopping with Ctrl+C), shut down and remove the Compose resources:

```bash
docker compose down
