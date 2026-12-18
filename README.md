# Product Delivery Agent Team

This repository contains a team of GitHub Copilot custom agents for the product development lifecycle.
The team starts with a client requirement and works through requirements, design, code, review, testing, a pull request, Dev deployment, and sign-off.

## Quick start

1. Open this folder in VS Code with GitHub Copilot, or use Copilot CLI or GitHub.com Copilot agents.
2. Select the **Delivery Lead** agent.
3. Paste the client requirement, or give an issue link or work ID.
4. Follow the handoff to the next agent.
5. Each agent updates the same delivery record in `docs/delivery/<work-id>/delivery-record.md`.

## Agent flow

```text
Client requirement
      |
      v
Delivery Lead
      |
      v
Product Owner
      |
      v
Solution Architect
      |
      v
Developer -----> Code Reviewer
                    |
                    v
                QA Engineer (pre-merge)
                    |
                    v
                Release Engineer (merge + Dev deploy + smoke tests)
                    |
                    v
                QA Engineer (Dev verification)
                    |
                    v
                Delivery Lead (sign-off)
```

Feedback loops:

- Product Owner -> Delivery Lead: scope or client clarification is needed.
- Solution Architect -> Product Owner: requirements gap.
- Developer -> Solution Architect: design gap.
- Developer -> Delivery Lead: implementation blocker.
- Code Reviewer -> Developer: changes requested.
- Code Reviewer -> Delivery Lead: review blocker.
- QA Engineer -> Developer: defects found.
- Release Engineer -> Developer: smoke test failure.
- QA Engineer (Dev) -> Developer or Release Engineer: defect or environment issue.

## Shared skills

The team shares skills in `.github/skills/`.
Each skill is a folder with a `SKILL.md` file.
Copilot loads a skill when the task matches the skill description.

| Skill | Used by | What it covers |
| --- | --- | --- |
| `delivery-record` | All agents | Reading and updating the delivery record |
| `frontend-react-nextjs` | Architect, Developer, Reviewer, QA | React, TypeScript, and Next.js best practices |
| `backend-node-nestjs` | Architect, Developer, Reviewer, QA | Node.js, TypeScript, and NestJS best practices |
| `backend-python-fastapi` | Architect, Developer, Reviewer, QA | Python and FastAPI best practices |
| `ai-agentic-rag-mcp` | Architect, Developer, Reviewer, QA | Agentic RAG, MCP, and agent SDK best practices |

## Files

- `.github/agents/` - the 7 custom agent profiles.
- `.github/skills/` - shared skills used by more than one agent.
- `.github/copilot-instructions.md` - shared rules for the team.
- `docs/agent-team/README.md` - setup, usage, and handoff details.
- `docs/delivery/_template/delivery-record.md` - shared delivery record template.
- `.github/pull_request_template.md` - PR checklist for the Developer and Reviewer.

## Important note

This folder has no application code or CI/CD pipeline yet.
The Release Engineer agent uses the repository's existing Dev deployment workflow.
It stops and records a blocker if no Dev pipeline exists.
It never deploys to production.
