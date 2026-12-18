# Product Delivery Agent Team

This guide explains how the GitHub Copilot custom agents connect and how to run the workflow.

## Agent list

| Agent | File | Main job |
| --- | --- | --- |
| Delivery Lead | `.github/agents/delivery-lead.agent.md` | Entry point, intake, routing, and final sign-off |
| Product Owner | `.github/agents/product-owner.agent.md` | User stories, acceptance criteria, scope, and open questions |
| Solution Architect | `.github/agents/solution-architect.agent.md` | Technical design, test strategy, and Dev deployment plan |
| Developer | `.github/agents/developer.agent.md` | Code, tests, checks, and pull request |
| Code Reviewer | `.github/agents/code-reviewer.agent.md` | Read-only review and approval decision |
| QA Engineer | `.github/agents/qa-engineer.agent.md` | Test plan, pre-merge checks, and Dev verification |
| Release Engineer | `.github/agents/release-engineer.agent.md` | Merge, Dev deployment, smoke tests, and rollback check |

## Shared skills

Shared skills live in `.github/skills/<skill-name>/SKILL.md`.
Several agents use each skill.
Copilot loads a skill when the task matches the skill description.
You can also invoke a skill directly as a slash command, for example `/frontend-react-nextjs`.

| Skill | Used by | What it covers |
| --- | --- | --- |
| `delivery-record` | All 7 agents | Reading and updating the delivery record, Summary fields, and Handoff Log |
| `frontend-react-nextjs` | Solution Architect, Developer, Code Reviewer, QA Engineer | React, TypeScript, and Next.js design, code, review, and test rules |
| `backend-node-nestjs` | Solution Architect, Developer, Code Reviewer, QA Engineer | Node.js, TypeScript, and NestJS design, code, review, and test rules |
| `backend-python-fastapi` | Solution Architect, Developer, Code Reviewer, QA Engineer | Python and FastAPI design, code, review, and test rules |
| `ai-agentic-rag-mcp` | Solution Architect, Developer, Code Reviewer, QA Engineer | Agentic RAG, MCP, and agent harness SDK design, code, review, and test rules |

Each agent lists its skills in the `Shared skills` section of its agent file.
Skills give guidance. Agent guardrails and role limits still apply.

## How the agents connect

The agents connect in two ways:

1. **Handoffs** - each agent offers the next agent with a prepared prompt.
2. **Shared delivery record** - each agent reads and updates `docs/delivery/<work-id>/delivery-record.md`.

The delivery record is the source of truth when a handoff happens in a new chat or on GitHub.com.

## Handoff map

```text
Delivery Lead -> Product Owner -> Solution Architect -> Developer
Developer -> Code Reviewer
Code Reviewer -> QA Engineer
QA Engineer -> Release Engineer
Release Engineer -> QA Engineer
QA Engineer -> Delivery Lead
```

Feedback handoffs:

```text
Product Owner -> Delivery Lead
Solution Architect -> Product Owner
Developer -> Solution Architect
Developer -> Delivery Lead
Code Reviewer -> Developer
Code Reviewer -> Delivery Lead
QA Engineer -> Developer
Release Engineer -> Developer
Release Engineer -> Delivery Lead
```

## Run the workflow in VS Code

1. Open the repository in VS Code.
2. Select the **Copilot** harness in the Chat view.
3. Enable `chat.agentHost.handoffs.enabled` in Settings so the handoff tool is available.
4. Select **Delivery Lead** from the Agent dropdown.
5. Send the client requirement.
6. Review the delivery record and accept the handoff choice.

The agent files also include `handoffs` frontmatter.
VS Code uses that frontmatter in the Local harness and translates it in Copilot sessions when handoffs are enabled.

## Run the workflow in Copilot CLI

1. Start Copilot CLI in the repository.
2. Run `/agent` and select **Delivery Lead**.
3. Send the client requirement.
4. Use the handoff choices, or run `/agent` again and select the next agent named in the delivery record.

You can also name the agent in a prompt, for example:

```text
Use the Product Owner agent. Read docs/delivery/2026-12-18-client-portal/delivery-record.md and complete the Requirements section.
```

## Run the workflow on GitHub.com

GitHub.com Copilot cloud agent ignores the `handoffs` frontmatter.
Use the delivery record and the `Next handoff` block at the end of each agent response.

1. Open the Agents tab or panel.
2. Select **Delivery Lead**.
3. Send the client requirement.
4. When the agent finishes, read the `Next handoff` block.
5. Select the named agent from the dropdown.
6. Paste the prompt from the block.

If the `agent` tool is available, an agent may delegate a safe next step.
Agents must stop before merge or Dev deployment unless the user asked for it.

## Delivery record rules

- Path: `docs/delivery/<work-id>/delivery-record.md`
- Work ID: issue number or `YYYY-MM-DD-short-name`
- Template: `docs/delivery/_template/delivery-record.md`
- Each agent updates only its own section, the Summary fields, and the Handoff Log.
- Each agent sets `Current stage`, `Current owner`, and `Status`.
- Each handoff adds one row to the Handoff Log.

## Dev environment contract

The Release Engineer agent expects the repository to provide:

- A Dev branch, for example `dev` or `develop`.
- A GitHub Actions workflow or other CI/CD pipeline that deploys that branch to the Dev environment.
- A Dev environment URL.
- Required secrets stored in GitHub Actions secrets or environment secrets.
- A smoke test command or a small set of checks for the Dev URL.
- A rollback path, such as re-running the previous deployment or reverting the merge commit.

If any item is missing, the Release Engineer stops and records the blocker in the delivery record.
It does not create a new deployment pipeline unless the user explicitly asks for one.

## Guardrails

- No production deployment.
- No secrets in files, prompts, logs, or reports.
- No force push.
- No bypass of branch protection or required checks.
- No merge without an approved review and passing checks.
- No test weakening to make a check pass.
- No claim that a check ran if it did not run.

## Add a new skill

1. Create `.github/skills/<skill-name>/SKILL.md`.
2. Use lowercase letters, numbers, and hyphens for the folder name.
3. Set `name` to the exact folder name.
4. Write a `description` that says what the skill does and when to use it.
5. Keep the body short and focused on rules an agent can apply.
6. Add the skill to the `Shared skills` section in each agent that uses it.
7. Add the skill to the table in the Shared skills section of this guide.

## Add a new agent

1. Copy an existing file in `.github/agents/`.
2. Use a unique `name` and file name.
3. Set a clear `description` that starts with what the agent does and when to use it.
4. Restrict `tools` to what the role needs.
5. Add handoffs to the next agent and the return agent.
6. Add the new role to the handoff map in this guide and in `.github/copilot-instructions.md`.
