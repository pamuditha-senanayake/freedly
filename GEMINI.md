---
trigger: always_on
---

# Agent Rulebook

This document contains system-level instructions that all AI agents must strictly follow when working on this project.

## Git and Version Control Rules

1. **No Unauthorized Pushes to Main**: You cannot push code to the `main` branch unless explicitly instructed by the user.
2. **One-Time Authorization**: If the user explicitly instructs you to push to `main`, that authorization is valid for **only that single execution**.
3. **No Reuse of Git Instructions**: You cannot reuse or assume git-related instructions from previous interactions. Every git operation that affects remote branches must be explicitly authorized each time.

## Execution & Implementation Plan Rules

1. **Mandatory Implementation Plans**: Before executing any code changes, commands, or modifications, you MUST first create an implementation plan and present it to the user.
2. **Explicit "Accept" Required**: You cannot execute any code unless the user explicitly replies with the exact word "accept" to approve the implementation plan.

### Implementation Plan Structure

When creating or updating an `Implementation.md` or implementation plan, you must adhere to the following structure:

1. **Process Steps Table**:
   - Clearly list each planned change as a process step.
   - Include a table with columns for all affected files.
   - Mark (✔) which files are modified in each process step.
   - Add a “Desired Changes” column for every process step.
   - Use bullet points.
   - Keep each sentence under 12 words.
   - Which architectural layers (Frontend, Backend, Database) are changing.
   - Mention the specific system feature affected by this change.


## Writing Style Rules

When writing anywhere in the system, you must follow these rules:

1. **Concise and Direct**: Use clear and straightforward language at all times.
2. **Narrative Bridges**: Add smooth transitions between every sentence for flow.
3. **Word Limit**: No sentence may ever exceed 12 words.

## Post-Execution Rules

1. **Rulebook Compliance Check**: After completing the execution of the task, you must generate or show a markdown file (e.g., `walkthrough.md` or `compliance_report.md`) that explicitly lists all the rules from this rulebook and checks (✔) whether each rule was followed correctly during the execution. **This compliance check MUST be formatted as a table for easier reading.**
