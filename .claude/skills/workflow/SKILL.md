---
name: workflow
description: Parameterized entry for classifying, creating, recovering, handing off, executing, reviewing, verifying, promoting, and closing Agent-assisted tasks.
argument-hint: "[step] [tasks/{task-id} or task description]"
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(date *), Bash(git status *), Bash(git diff *)
---

# Workflow Command

This skill is the command layer over `.agents/workflow.yml`.

## Empty Invocation

When invoked without a step, do not start workflow work. Return this menu:

| Command | Purpose |
|---------|---------|
| `workflow classify <description>` | Classify Small / Medium / Heavy |
| `workflow new <description>` | Create a minimal recoverable workspace |
| `workflow new-complex <description>` | Create the worked complex-task shape |
| `workflow recover tasks/{task-id}` | Recover the first unchecked item |
| `workflow handoff tasks/{task-id} [--controlled or --emergency] [reason]` | Persist transition context and stop |
| `workflow requirement tasks/{task-id}` | Clarify requirement and acceptance |
| `workflow design tasks/{task-id}` | Create or update design review context |
| `workflow plan tasks/{task-id}` | Prepare executable Phase / `Wxx` items |
| `workflow phase tasks/{task-id} <topic>` | Add focused Phase context |
| `workflow subreq tasks/{task-id} <topic>` | Add an independent `Rxx` lifecycle |
| `workflow implement tasks/{task-id}` | Execute the first unchecked item |
| `workflow review tasks/{task-id}` | Run a selected explicit implementation review |
| `workflow verify tasks/{task-id}` | Execute or decide verification gates |
| `workflow merge-review <branch or range>` | Evaluate merge value and risk |
| `workflow promote tasks/{task-id}` | Promote verified docs / rule / skill candidates |
| `workflow backlog tasks/{task-id} [item]` | Route deferred work |
| `workflow lint [tasks/{task-id}]` | Check workflow and task structure |
| `workflow closeout tasks/{task-id}` | Reconcile docs, backlog, status, and archive |

## Always Read

1. `AGENTS.md`
2. `.agents/workflow.yml`
3. `.agents/rules/development-guide.md`

For task work, read the explicit task's `plan.md` and follow `tasks/README.md`.

## Task Path Rule

Resolve aliases, argument types, and owners from the manifest. A step whose
argument starts with `task_path` requires an explicit `tasks/{task-id}`. If it
is missing, request the path and stop that workflow step.

On recovery, select the first unchecked plan item. Read its `Latest handoff`
before linked phase context and apply `continue` or `stabilize-first`. Task
shape, Phase / `Wxx` / `Rxx`, phase-local closure, and status are owned by
`tasks/README.md`.

## Handoff

Follow `.agents/standards/03-handoff-and-recovery.md`. An omitted flag requests
`auto`; infer controlled or emergency from observable intent and risk, asking
only when the distinction is material and waiting is safe. A successful handoff
creates a schema-v2 immutable record, updates the current-item pointer, reports
the recover command, and terminates the current execution.

## Lint

For a named task, check:

- exact required plan headings from the manifest;
- a first unchecked item for active work;
- latest handoff schema, task, active item, decision source, and mode tuple;
- phase-local checkboxes before parent completion;
- docs-sync, backlog, and archive status at closeout;
- stale or broken owner links.

Also run the repository's structural, Markdown, link, and focused test commands
when available. Report missing commands as unverified rather than inventing a
pass.

## Do Not

- Do not recover by scanning archive, legacy, or all records.
- Do not let a handoff, phase file, or local checklist replace plan progress.
- Do not turn every task into Heavy workflow.
- Do not treat a gate or skill as authorization for remote, destructive, data,
  credential, commit, push, or external operations.
