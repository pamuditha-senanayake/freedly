# Copiable Prompts

This document contains useful prompts and constraints to provide to AI agents when starting new tasks or conversations.

## Prompt 1: Strict Rulebook Adherence

Copy and paste the following constraint when you want the agent to strictly adhere to the project's rulebook:

```text
[constraints - top level priority]
you should follow rulebook.md 100%
[tasks]
```

## Prompt 2: Implementation Plan Structure

Copy and paste this prompt when asking an agent to create or update an implementation plan:

```text
Implementation.md Structure Update
Clearly list each planned change as a process step.
Include a table with columns for all affected files.
Mark (✔) which files are modified in each process step.
Add a “Desired Changes” column for every process step.
Use bullet points.
Keep each sentence under 12 words.
```
