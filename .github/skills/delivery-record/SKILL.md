---
name: delivery-record
description: Read and update the shared delivery record at docs/delivery/<work-id>/delivery-record.md. Use when any agent starts work, updates its own section, sets the Summary fields, or adds a Handoff Log row.
---

# Delivery Record

Use this skill in every agent role.
The delivery record is the shared source of truth for one client requirement.

## Path and template

- Record: `docs/delivery/<work-id>/delivery-record.md`
- Template: `docs/delivery/_template/delivery-record.md`
- Work ID: issue number, or `YYYY-MM-DD-short-name`

## Before you act

1. Find the record for the work ID.
2. Read the whole record.
3. Confirm that the previous stage is complete and that you are the `Current owner`.
4. If the record is missing, create it from the template only when your role allows it (Delivery Lead).

## Section ownership

| Section | Owner |
| --- | --- |
| Summary | All agents (update only the fields listed below) |
| 1. Intake | Delivery Lead |
| 2. Requirements | Product Owner |
| 3. Technical Design | Solution Architect |
| 4. Implementation | Developer |
| 5. Code Review | Code Reviewer |
| 6. QA | QA Engineer |
| 7. Dev Deployment | Release Engineer |
| 8. Handoff Log | All agents (append one row) |

Rules:

- Edit only your own section.
- Do not delete or rewrite sections owned by other agents.
- Do not overwrite earlier findings or results. Add new lines or rows.
- Never write secrets, tokens, passwords, or personal data into the record.

## Summary fields to update

After each step, set:

- `Current stage`: Intake, Requirements, Design, Implementation, Review, QA, Dev Deploy, Dev Verification, or Done
- `Current owner`: the next agent name, or Delivery Lead at sign-off
- `Status`: a short status from the list below
- `Last updated`: `YYYY-MM-DD HH:MM timezone`
- `PR` and `Dev URL` when they change

Common status values:

- `In progress`
- `Ready for requirements`
- `Ready for design`
- `Ready for implementation`
- `Ready for review`
- `Approved - ready for QA`
- `Changes requested`
- `Defects found`
- `Ready for Dev deploy`
- `Deployed to Dev - ready for QA`
- `Defects found in Dev`
- `Ready for sign-off`
- `Delivered`
- `Blocked - <reason>`

## Handoff Log row

Append one row for each handoff:

| Time | From | To | Reason | Status |
| --- | --- | --- | --- | --- |
| YYYY-MM-DD HH:MM | <agent> | <agent> | <short reason> | sent, pending, or blocked |

- Use `sent` only when a handoff tool ran or the user moved the work.
- Use `pending` when you wrote a `Next handoff` block but no handoff tool ran.
- Use `blocked` when the next step cannot start.

## Evidence rules

- Record exact commands and their results.
- Record `not run` when a check did not run.
- Do not claim a check passed if you did not run it.
- Link the PR, workflow run, and Dev URL when they exist.
