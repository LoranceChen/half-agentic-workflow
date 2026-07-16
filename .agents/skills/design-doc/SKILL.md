---
name: design-doc
description: Create or update a task-local technical design review snapshot from requirements, stable project owners, existing implementation patterns, or new implementation evidence.
argument-hint: "<tasks/{task-id} or requirement/design input>"
allowed-tools: Read, Glob, Grep, Write, Edit
---

# Design Document

Use this skill for a current design review snapshot, not for post-development
stable module documentation.

## Steps

1. Read `.agents/workflow.yml`, `tasks/README.md`, and the explicit task plan.
2. Recover through the first unchecked item, latest handoff, and linked phase
   when applicable.
3. Read the narrow stable architecture and code owners. Use an existing similar
   implementation as evidence, not as an unquestioned template.
4. For cross-owner replacement, dual-path compatibility, staged migration,
   layered rollback, long-running work, or repeated review non-convergence,
   read `.agents/standards/08-complex-architecture-change.md` and shape the
   design around a first vertical slice and reviewable expansion gates.
5. If the choice is non-obvious, apply `solution-evaluation` before settling the
   project-specific tradeoff.
6. Record goal, scope, owner boundaries, options, decision, data or state
   ownership, lifecycle, compatibility, failure behavior, verification, and
   rollback where relevant.
7. Use `doc-writing-style` and `.agents/rules/doc-writing-conventions.md`.
8. Keep a simple design in the owning phase. Create `design.md` only when a
   standalone human-review snapshot reduces context or decision risk.
9. Update `plan.md` with a design review or refinement gate when the design
   changes the real next action.

`design.md` is allowed to evolve when implementation, review, or verification
reveals a new lifecycle, ownership, compatibility, deployment, or validation
fact. Do not hide that drift only in chat or evidence.

## Output

Cover both views, in one file or separate task-local sections as complexity
requires:

- Human review: conclusion, scope, options, owner decisions, cost, risks, and
  open P0/P1/P2 questions.
- Engineering execution: code owners, intended changes, ordered steps,
  verification, rollback or recovery, and unverified risk.

Do not write an unverified task design into stable `docs/`.
