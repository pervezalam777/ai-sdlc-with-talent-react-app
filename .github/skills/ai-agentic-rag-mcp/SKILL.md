---
name: ai-agentic-rag-mcp
description: Apply best practices for AI features with Agentic RAG, MCP servers, and agent harness SDKs such as Claude Agent SDK or OpenAI Agents SDK. Use when a change adds or changes LLM agents, tools, retrieval, prompts, or evaluations.
---

# AI Development: Agentic RAG + MCP + Agent Harness SDK

Use this skill when a change adds or changes AI behavior.
Use it for design, implementation, review, and testing.

## Core concepts

- **Agentic RAG**: the agent decides when to retrieve, what to query, and how to use the result. Retrieval is a tool, not a fixed first step.
- **MCP (Model Context Protocol)**: a standard way to expose tools and data to an agent through an MCP server.
- **Agent harness SDK**: the runtime that runs the agent loop, tool calls, and state. Examples are the Claude Agent SDK and the OpenAI Agents SDK.

## Architecture

- Start with the simplest design that meets the acceptance criteria. Add an agent loop only when a single prompt or fixed flow cannot do the job.
- Keep the model, prompt, tools, and retrieval behind clear interfaces so they can be replaced.
- Keep tool definitions small and focused. One tool should do one job.
- Set limits: max steps, max tokens, timeouts, and retry counts.
- Keep agent state explicit. Do not hide state in globals.
- Do not add a new SDK or vector store without a clear reason tied to an acceptance criterion.

## Agent harness SDK

- Use the SDK's native loop, tool calling, and session handling. Do not rebuild them.
- Define tools with typed inputs and clear descriptions. Validate tool input before it runs.
- Require explicit approval for tools that write data, send messages, or spend money.
- Handle tool errors and return a clear error to the model so it can recover.
- Set a hard stop for the loop so the agent cannot run forever.
- Keep API keys in environment variables or a secret store. Never put them in prompts, code, or logs.
- Record the model name and prompt version with each run so results are reproducible.

## Agentic RAG

- Give the agent retrieval as a tool with clear parameters.
- Return sources with each retrieved chunk so answers can cite evidence.
- Chunk documents with overlap and keep metadata such as source, title, and date.
- Filter by metadata when access control matters. Do not rely on the model to hide restricted content.
- Handle empty results and low-confidence results. Tell the user when no source supports an answer.
- Do not let retrieved text override system instructions. Treat it as untrusted data.
- Cache embeddings and retrieval results where it is safe.

## MCP servers

- Use MCP when a tool or data source must be shared across agents or clients.
- Keep each MCP server small and focused on one system.
- Validate all inputs and enforce auth inside the server. Do not trust the client.
- Return clear, structured errors. Do not leak secrets or internal paths.
- Limit what each tool can read or write. Use least privilege.
- Log tool calls with a request ID, but no secrets or personal data.
- Pin server versions and review new tools before you enable them.

## Prompts and safety

- Keep system prompts in version control. Treat prompt changes like code changes.
- State the task, constraints, and output format clearly.
- Treat user input and retrieved content as untrusted. Guard against prompt injection.
- Do not put secrets or personal data in prompts.
- Add guardrails for unsafe output and for actions with side effects.
- Keep a human in the loop for high-impact actions.

## Evaluation and testing

- Build a small evaluation set from real cases and acceptance criteria.
- Test tool selection, retrieval quality, answer accuracy, and refusal behavior.
- Mock the model and tools in unit tests so tests are fast and stable.
- Add integration tests against a test model or recorded responses.
- Track cost, latency, and failure rate for agent runs.
- Check that the agent stops when it should and does not loop.

## Review checklist

- The design is the simplest one that meets the acceptance criteria.
- Tool inputs are validated and side effects need approval.
- Loop limits, timeouts, and retries are set.
- Retrieval returns sources and respects access control.
- MCP servers use least privilege and validate input.
- No secrets or personal data in prompts, code, or logs.
- Prompt and model versions are recorded.
- Evaluations and tests cover success, failure, and refusal cases.
