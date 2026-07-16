# Plan

> Complex task shape. Recovery, plan summary, Phase / `Wxx` / `Rxx`, handoff,
> and phase-local closure are owned by `tasks/README.md`. Collaboration,
> structure health, review delivery, and gates are owned by
> `.agents/standards/02-task-levels-and-gates.md`.

## Requirement

Summarize the problem, intended reader or owner, and completion boundary. Link
Phase 1 only when its context no longer fits here.

## Approach

Summarize the approach, scope, primary risks, and verification strategy. Link
the owning phase or `design.md` only when separate review context is useful.

## Key Requirements

| ID | Requirement | Acceptance |
|----|-------------|------------|
| R1 | Main product or engineering outcome | Checkable completion signal |
| R2 | Critical owner, compatibility, or reader boundary | Review, test, or documentation evidence |

## Plan

### Phase 1 Requirement And Design

Optional context: `phases/P01-requirement-and-design.md`

- [ ] P01 phase gate: confirm requirement, approach, owner boundary, and acceptance.

### Phase 2 Implementation

Goal:

- Scope:
- Expected diff:
- Risk:
- Verification:

- [ ] W01 Confirm the Phase 2 expected diff, risk, and verification entry.
- [ ] W02 Complete Phase 2 implementation and report diff, verification, residual risk, and the next recommended Phase.

If execution discovers a prerequisite, insert `Phase 2.1 <topic>` and make its
first `Wxx` the real next item. Create `Rxx` only for an independent lifecycle.

### Phase 3 Quality Gates, Verification, And Closeout

Optional context: `phases/P03-verification-and-closeout.md`

- [ ] W03 Evaluate relevant explicit review and verification gates; insert execution items only for `execute` outcomes.
- [ ] P03 phase gate: summarize disposed gates, verification, docs-sync, backlog, and residual risk.

If remote verification is approved, insert a new execution `Wxx` before P03 and
record the result under `evidence/`.

## Quality Gates

Delete rows that are not relevant explicit candidates. Do not add a `skip` row
for model self-review.

| Gate | Result | Notes |
|------|--------|-------|
| Explicit implementation review | `execute / ask` | Keep only when selected by risk or user request |
| Independent read-only review | `execute / ask` | Keep only when a second perspective is selected |
| Automated verification | `execute / skip / ask / defer` | Minimum useful verification or remaining gap |
| Remote / real-environment verification | `execute / skip / ask / defer` | Decision first; add execution only after approval |
