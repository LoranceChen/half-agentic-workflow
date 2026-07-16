# Skills And Documentation Maintenance Trigger

Use this closeout trigger when a task reveals reusable engineering knowledge.

## Trigger

- A bug exposes a reusable root cause, investigation path, or test pattern.
- A user correction or repeated failure changes the recommended workflow.
- A refactor produces a reusable migration or validation method.
- Context was repeatedly wasted on the wrong owner or recovery entry.
- The user explicitly asks to preserve a pattern.

## Route

1. Separate one-time evidence from a reusable rule or workflow.
2. Keep one-time evidence in the task workspace.
3. Put stable architecture or operational facts in `docs/`.
4. Put always-on triggers in `.agents/rules/` and stable shared policy in
   `.agents/standards/`.
5. Put a repeated, focused, triggerable procedure in
   `.agents/skills/{name}/SKILL.md`.
6. Put non-blocking work in task or project backlog with an owner and reopen
   condition.
7. Update `.agents/workflow.yml` or the smallest routing index when an entry
   changes.

Do not copy the same fact into task progress, evidence, stable docs, and a skill.
