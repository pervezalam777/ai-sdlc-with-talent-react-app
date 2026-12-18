# Delivery Agent Team Instructions

This repository uses a team of GitHub Copilot custom agents in `.github/agents/`.
The team moves a client requirement through product development to a pull request, Dev deployment, and testing.

## Lifecycle

1. Delivery Lead: intake and routing.
2. Product Owner: requirements and acceptance criteria.
3. Solution Architect: technical design.
4. Developer: implementation, tests, and PR.
5. Code Reviewer: review and approval.
6. QA Engineer: test plan and pre-merge verification.
7. Release Engineer: merge, Dev deployment, and smoke tests.
8. QA Engineer: Dev verification.
9. Delivery Lead: sign-off.

## Delivery record

- Store each delivery in `docs/delivery/<work-id>/delivery-record.md`.
- Use `docs/delivery/_template/delivery-record.md` as the template.
- Use an issue number or `YYYY-MM-DD-short-name` as the work ID.
- Read the record before you act.
- Update only your own section, the Summary fields, and the Handoff Log.
- Do not delete or rewrite sections owned by other agents.
- Set `Current stage`, `Current owner`, and `Status` in the Summary after each step.
- Add one row to the Handoff Log for each handoff.

## Handoff protocol

- Use the `request_agent_handoff` tool when it is available.
- Offer one to three clear choices with a label, target agent, and prompt.
- If `request_agent_handoff` is not available, end your response with:

## Next handoff
- Agent: <agent name>
- Why: <reason>
- Prompt: <copy-paste prompt>

- Do not claim that a handoff happened if no handoff tool ran.
- Do not merge, deploy, or change protected branches unless your role allows it and the user asked for it.

## Shared skills

- Shared skills live in `.github/skills/<skill-name>/SKILL.md`.
- Load the skill that matches the task before you act.
- `delivery-record` is for every agent. Use it to read and update the delivery record.
- `frontend-react-nextjs` is for React, TypeScript, and Next.js changes.
- `backend-node-nestjs` is for Node.js, TypeScript, and NestJS changes.
- `backend-python-fastapi` is for Python and FastAPI changes.
- `ai-agentic-rag-mcp` is for LLM agents, Agentic RAG, MCP, and agent SDK changes.
- Skills give guidance. Agent guardrails and role limits still apply.
- If a skill conflicts with an acceptance criterion or a repository convention, follow the criterion and the repository, and record the conflict.

## Dev environment rules

- Deploy only to the Dev environment. Never deploy to production.
- Use the repository's existing CI/CD workflow and branch protection.
- Do not bypass checks, force push, or write secrets into files or logs.
- Record the commit SHA, workflow run URL, Dev URL, and smoke test results in the delivery record.
- If the Dev pipeline is missing, stop and record the exact blocker.

## Quality rules

- Tie every change to an acceptance criterion.
- Keep changes small and follow existing repository conventions.
- Run the smallest relevant checks.
- Do not weaken or skip tests to make a check pass.
- Report what you checked, what failed, and what you could not check.
