# Delivery Record: <work-id>

## Summary

- Client: <client name>
- Work ID: <issue number or YYYY-MM-DD-short-name>
- Requested outcome: <one sentence>
- Current stage: Intake
- Current owner: Delivery Lead
- Status: In progress
- PR: <link or "not created">
- Dev URL: <link or "not deployed">
- Last updated: <YYYY-MM-DD HH:MM timezone>

## 1. Intake (Delivery Lead)

### Client requirement

<The client request in plain language.>

### Problem and desired outcome

<What problem the client has and what success looks like.>

### Success measures

- <Measure 1>
- <Measure 2>

### Constraints and assumptions

- <Constraint or assumption>

### Blocking questions

- <Question, or "None">

## 2. Requirements (Product Owner)

### User stories

- As a <role>, I want <capability>, so that <benefit>.

### Acceptance criteria

- AC-1: Given <context>, when <action>, then <result>.
- AC-2: Given <context>, when <action>, then <result>.

### In scope

- <Item>

### Out of scope

- <Item>

### Assumptions and dependencies

- <Item>

### Open questions

- <Question, or "None">

## 3. Technical Design (Solution Architect)

### Approach

<The smallest design that meets the acceptance criteria.>

### Components and files

- <Component or file>: <change>

### Data and API changes

<Schema, API, contract, or "None".>

### Security and privacy

<Auth, input validation, secrets, data handling, or "No special concerns".>

### Test strategy

- <Unit, integration, end-to-end, manual, or other checks>

### Dev deployment plan

<Branch, workflow, environment, Dev URL, smoke checks, rollback.>

### Risks and rollback

- <Risk>: <Mitigation or rollback>

## 4. Implementation (Developer)

### Changes

- <File or area>: <summary>

### Tests added or updated

- <Test file or case>: <what it covers>

### Commands run and results

- `<command>`: <pass, fail, or not run, with a short result>

### PR

- Link: <PR URL or "not created">
- Base branch: <dev branch or default branch>
- Head branch: <branch name>
- Commit SHA: <SHA>

### Known limitations

- <Limitation, or "None">

## 5. Code Review (Code Reviewer)

### Verdict

<Approved, Changes requested, or Blocked>

### Findings

| Severity | File | Issue | Required fix |
| --- | --- | --- | --- |
| <Critical/High/Medium/Low> | <path:line> | <problem> | <fix or test> |

### Acceptance criteria check

- AC-1: <Met, not met, or not verified>
- AC-2: <Met, not met, or not verified>

## 6. QA (QA Engineer)

### Test plan

| Acceptance criterion | Test type | Test or check | Expected result |
| --- | --- | --- | --- |
| AC-1 | <Unit/Integration/E2E/Manual> | <test or check> | <expected result> |

### Pre-merge test results

- `<command or check>`: <pass, fail, or not run, with a short result>

### Dev verification results

- <Check>: <pass, fail, or not run, with a short result>

### Defects

| ID | Severity | Steps | Expected | Actual | Owner |
| --- | --- | --- | --- | --- | --- |
| <ID> | <Critical/High/Medium/Low> | <steps> | <expected> | <actual> | <agent> |

## 7. Dev Deployment (Release Engineer)

### Pre-deploy checks

- Review approved: <yes/no>
- QA pre-merge passed: <yes/no>
- Required checks passed: <yes/no>
- PR merged: <yes/no>

### Deployment

- Branch: <dev branch>
- Commit SHA: <SHA>
- Workflow run: <URL or "not run">
- Dev URL: <URL or "not available">
- Time: <YYYY-MM-DD HH:MM timezone>

### Smoke tests

- <Check>: <pass, fail, or not run, with a short result>

### Rollback

<Rollback status or "Not needed".>

## 8. Handoff Log

| Time | From | To | Reason | Status |
| --- | --- | --- | --- | --- |
| <YYYY-MM-DD HH:MM> | <agent> | <agent> | <reason> | <sent, pending, or blocked> |
