---
name: backend-node-nestjs
description: Apply Node.js, TypeScript, and NestJS best practices for design, implementation, review, and testing. Use when a change touches NestJS modules, controllers, services, DTO validation, auth, or Node.js backend tests.
---

# Backend: Node.js + TypeScript + NestJS

Use this skill when a change touches the Node.js or NestJS backend.
Use it for design, implementation, review, and testing.

## Architecture

- Follow the existing module structure. Keep one feature per module.
- Keep controllers thin. Put business logic in services.
- Use dependency injection. Do not create hidden singletons.
- Split code by feature, not by type, when the repo already does so.
- Do not add a new library, ORM, or queue without a clear reason tied to an acceptance criterion.

## TypeScript

- Keep `strict` mode on. Do not add `any` or `@ts-ignore` to silence errors.
- Type request and response shapes. Share contracts with the client when possible.
- Use DTOs with `class-validator` and `class-transformer` for input.
- Enable a global `ValidationPipe` with `whitelist: true` and `forbidNonWhitelisted: true` when the repo allows it.

## Controllers and services

- Keep route handlers small. Validate input, call the service, map the result.
- Return consistent response shapes and correct HTTP status codes.
- Do not leak stack traces, SQL errors, or internal IDs in responses.
- Keep transactions around multi-step writes.
- Make write operations safe to retry where possible.

## Auth and security

- Check authentication and authorization on the server for every protected route.
- Use guards and decorators for auth and roles. Do not repeat checks in each controller.
- Hash passwords with a strong algorithm such as bcrypt or argon2.
- Validate and sanitize all input. Never pass user input into raw queries.
- Store secrets in environment variables or a secret store. Never commit them.
- Set CORS, rate limits, and security headers on purpose.
- Do not log secrets, tokens, passwords, or personal data.

## Errors and logging

- Use exception filters for consistent error responses.
- Use structured logging with a request ID.
- Log enough context to debug, but no sensitive data.
- Handle timeouts and failures from external services.

## Data

- Use migrations for schema changes. Never edit the production schema by hand.
- Add indexes for new query patterns.
- Avoid N+1 queries. Select only the fields you need.
- Validate data at the boundary and keep constraints in the database too.

## Testing

- Unit test services with dependencies mocked.
- Add integration tests for controllers and guards with a test database or container.
- Cover success, validation error, auth error, not-found, and conflict cases.
- Run the repo's build, lint, type check, and tests.

## Review checklist

- Controllers are thin and services hold the logic.
- Input is validated with DTOs.
- Auth and authorization are enforced on the server.
- Errors are handled and do not leak internals.
- No secrets in code or logs.
- Migrations and indexes are included when data changes.
- Tests cover the new behavior and failure paths.
