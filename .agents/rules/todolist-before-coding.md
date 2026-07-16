# Implementation Plan Trigger

This rule decides when coding needs a recoverable plan. Task grading and gates
are owned by `.agents/standards/02-task-levels-and-gates.md`; task structure is
owned by `tasks/README.md`.

## Trigger

Create or recover `tasks/{task-id}` before implementation when:

- the task is Heavy;
- a Medium task needs cross-session recovery, review evidence, multi-agent
  ownership, long-running verification, or a durable decision trail;
- the change affects a public contract, storage, configuration compatibility,
  lifecycle, concurrency, rollout, rollback, or remote behavior; or
- the user asks for a recoverable implementation plan.

Small and bounded Medium tasks may use a short conversational plan containing
goal, assumptions, expected files, steps, verification, and docs impact.

## Route

1. Confirm the requirement boundary is clear enough to implement.
2. Read `.agents/workflow.yml` and `tasks/README.md`.
3. Create or recover `tasks/{task-id}/plan.md`.
4. Ensure its first unchecked item is the real next action and its relevant
   gates have `execute`, `skip`, `ask`, or `defer` outcomes.
5. Start implementation only when scope, risk, and minimum verification are
   reviewable.

Do not duplicate Phase, `Wxx`, `Rxx`, handoff, or closeout policy here.
