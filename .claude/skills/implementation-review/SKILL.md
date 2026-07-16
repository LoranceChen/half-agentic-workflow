---
name: implementation-review
description: Perform a visible, read-only engineering review when the user requests it or the task-level policy selects an explicit implementation review gate.
argument-hint: "<diff, code path, feature, or tasks/{task-id}>"
allowed-tools: Read, Glob, Grep, Bash(git diff *), Bash(git status *), Bash(rg *)
---

# Explicit Implementation Review

Low-risk implementation uses model self-review and does not load this skill.
Use it only after `.agents/standards/02-task-levels-and-gates.md` selects a
visible review or the user explicitly asks for one.

## Steps

1. Fix the review scope: current diff, named files, or the implemented portion
   of a task.
2. Read the requirement, plan, stable owner, implementation, tests, and existing
   verification evidence needed for that scope.
3. Load only the relevant sections of
   `.agents/skills/implementation-review/references/high-risk-checklist.md` for
   the diff's risk shape.
4. Trace behavior beyond changed lines when the diff affects initialization,
   callbacks, state ownership, registration, dependencies, storage, public
   contracts, or failure cleanup.
5. Apply the finding, evidence, disposition, and Risk Gate contract in
   `.agents/standards/07-code-review.md`.
6. When repeated same-cluster findings cross actual fix boundaries, aggregate
   convergence evidence and perform the upper-layer assessment required by the
   task-level standard. Use
   `.agents/standards/08-complex-architecture-change.md` when that assessment
   produces a complex-change candidate; review count alone does not select it.
7. Decide whether an independent reviewer would materially reduce risk. Use
   `agent-orchestration` only when that gate is selected and authorized.

Keep review-only work read-only. Findings lead the output, followed by open
questions, verification gaps, verified evidence, and the Risk Gate. If there
are no concrete findings, say so and still report scope and evidence gaps.
