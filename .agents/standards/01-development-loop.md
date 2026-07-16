# Agent-Assisted Development Loop

This document explains how people and agents collaborate. Machine-readable
routing belongs to `.agents/workflow.yml`; task shape belongs to
`tasks/README.md`.

## Entry

```text
AGENTS.md -> .agents/workflow.yml -> .agents/rules/development-guide.md
```

Continuation requires an explicit `tasks/{task-id}`. Recovery starts from the
first unchecked item in `plan.md`, then reads its latest handoff before linked
phase context.

## Progressive Loop

```mermaid
flowchart TD
    Intake["Request"] --> Classify["Classify task"]
    Classify -->|Small| Direct["Scoped work and minimum verification"]
    Classify -->|Medium or Heavy| Requirement["Clarify requirement and boundary"]
    Requirement --> Design["Design or option decision"]
    Design --> Plan["Plan reviewable Phases"]
    Plan --> Implement["Implement and verify current Phase"]
    Implement --> Gate{"Explicit review or verification gate?"}
    Gate -->|execute| Review["Run selected gate"]
    Gate -->|skip, ask, or defer| Closeout["Docs, backlog, and skill closeout"]
    Review -->|design change| Design
    Review -->|more work| Implement
    Review -->|acceptable| Closeout
    Direct --> Closeout
```

Small work may stay conversational. Medium work uses a short plan or task
workspace when recovery matters. Heavy work requires a task workspace and adds
phase, record, evidence, bugfix, docs-sync, backlog, or sub-requirement context
only when justified.

Verified reusable knowledge moves through `docs-sync.md` to the narrow stable
owner. Deferred but current work moves to `backlog/`. Historical tasks are not
normal recovery roots.
