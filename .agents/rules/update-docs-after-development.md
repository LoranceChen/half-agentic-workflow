# Post-Development Documentation Trigger

This rule triggers closeout checks. Directory contracts are owned by
`.agents/workflow.yml`, `tasks/README.md`, `docs/README.md`, and
`backlog/README.md`.

## Timing

Run the check after the scoped implementation and minimum verification are
complete. Update task context earlier only when a new fact changes scope, the
next action, a gate, or recovery safety.

Stable facts, rules, and skills are not updated for every implementation slice.
Record candidates in task `docs-sync.md` when one exists, then promote verified
and reusable candidates at review or closeout.

## Closeout

1. Resolve relevant phase-local checkboxes.
2. Ensure bugfix and review evidence has a clear conclusion, recommendation,
   disposition, and residual risk.
3. Process `docs-sync.md`: promote, defer, or drop every candidate.
4. Reconcile durable deferred work with the matching project backlog cluster;
   update an existing item before creating a duplicate.
5. Keep one-time evidence in `records/` or `evidence/`; keep stable facts in the
   narrowest `docs/`, rule, standard, or skill owner.
6. Update `plan.md`, then move a closed workspace under
   `tasks/archive/{completed,cancelled,superseded}/`.

The final report states which owners were checked, what was promoted or
deferred, what was verified, and what remains unverified.
