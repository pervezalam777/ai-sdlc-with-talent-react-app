---
name: backend-python-fastapi
description: Apply Python and FastAPI best practices for design, implementation, review, and testing. Use when a change touches FastAPI routes, Pydantic models, async I/O, dependencies, or Python backend tests.
---

# Backend: Python + FastAPI

Use this skill when a change touches the Python or FastAPI backend.
Use it for design, implementation, review, and testing.

## Architecture

- Follow the existing project layout. Keep routers, services, and data access separate.
- Keep route handlers thin. Put business logic in services.
- Use dependencies for shared logic such as auth, database sessions, and settings.
- Do not add a new library, ORM, or task queue without a clear reason tied to an acceptance criterion.

## Python and typing

- Use type hints on functions, parameters, and return values.
- Use Pydantic models for request and response bodies.
- Use `pydantic-settings` for configuration from environment variables.
- Keep functions small and pure where possible.
- Use `pathlib` for file paths and `logging` for logs.

## FastAPI

- Use `APIRouter` per feature and set a clear prefix and tags.
- Set `response_model` on routes so responses are validated and documented.
- Use correct status codes and clear error responses with `HTTPException`.
- Use `async def` for routes that do async I/O. Do not block the event loop with sync calls.
- Run blocking work in a thread pool when needed.
- Add request validation limits and pagination for list endpoints.
- Keep OpenAPI docs accurate.

## Auth and security

- Check authentication and authorization on the server for every protected route.
- Use dependencies for auth so checks are not repeated in each route.
- Hash passwords with a strong algorithm such as bcrypt or argon2.
- Never build SQL with string formatting. Use parameters or the ORM.
- Store secrets in environment variables or a secret store. Never commit them.
- Set CORS, rate limits, and security headers on purpose.
- Do not log secrets, tokens, passwords, or personal data.

## Data and external calls

- Use migrations for schema changes. Never edit the production schema by hand.
- Add indexes for new query patterns.
- Avoid N+1 queries. Select only the fields you need.
- Set timeouts and retries on external calls.
- Close sessions and connections with context managers or dependencies.

## Errors and logging

- Use exception handlers for consistent error responses.
- Use structured logging with a request ID.
- Log enough context to debug, but no sensitive data.
- Do not leak stack traces or internal details in responses.

## Testing

- Use `pytest` and FastAPI's `TestClient` or `httpx.AsyncClient`.
- Override dependencies for auth and the database in tests.
- Cover success, validation error, auth error, not-found, and conflict cases.
- Run the repo's lint, type check, and tests, for example `ruff`, `mypy`, and `pytest`.

## Review checklist

- Routes are thin and services hold the logic.
- Input and output are typed with Pydantic models.
- Auth and authorization are enforced on the server.
- Async routes do not block the event loop.
- Errors are handled and do not leak internals.
- No secrets in code or logs.
- Migrations and indexes are included when data changes.
- Tests cover the new behavior and failure paths.
