# Concept And Owner Review

Use this short self-review before creating or expanding a rule, standard, skill, template, task file, or stable document. Its purpose is to prevent duplicate concepts, misleading names, and documents that own the wrong responsibility.

## Three Questions

1. Is this a new concept, or another name for an existing owner?
2. Does it belong at this layer, or is it a local example, task fact, route, override, or deferred item?
3. Will its name tell a new reader what to read, when to read it, and what not to expect from it?

## Decision Table

| Observation | Action |
|-------------|--------|
| Same principle already has a stable owner | Link to it; remove copied prose from the new file |
| New file only adds a tool-specific integration detail | Put it in an adapter, not the generic owner |
| New item is current task context | Keep it in `plan.md`, phase context, evidence, records, or task backlog |
| New item is verified and reusable | Promote it through `docs-sync.md` to docs, a rule, a standard, or a skill |
| New workflow is repeated, focused, and has a stable trigger | Create or extend a skill |
| Name mixes several responsibilities | Split the owner or rename it around one responsibility |

## Naming Rules

- Prefer names that state the reader's decision or artifact, such as `handoff-and-recovery`, `task-levels-and-gates`, or `document-system-governance`.
- Do not use versioned, temporary, person-specific, or project-private names in a generic kit.
- Do not add a new term when an existing one is precise enough. Explain aliases at a route boundary instead of multiplying owners.
- A README routes, a standard defines a stable contract, a skill executes a reusable workflow, and a task records current work.
