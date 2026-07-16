# Plan

> Minimum recoverable task shape. Recovery, Phase / `Wxx` / `Rxx`, handoff,
> and phase-local closure are owned by `tasks/README.md`. Collaboration,
> structure health, and quality gates are owned by
> `.agents/standards/02-task-levels-and-gates.md`.

## Requirement

Describe the problem, intended reader or owner, and completion condition in one
or two sentences.

## Approach

Describe the selected boundary, approach, primary risk, and verification idea.
Link an owning phase or `design.md` only when separate context is justified.

## Key Requirements

| ID | Requirement | Acceptance |
|----|-------------|------------|
| R1 | Required outcome | Concrete completion signal |

## Plan

### Phase 1 Scoped Change And Verification

- [ ] W01 Complete the scoped change.
- [ ] W02 Run the smallest meaningful verification and report diff, risk, and the next recommended Phase.

## Quality Gates

Keep only relevant explicit gate candidates. Model self-review is always-on and
does not need a ceremonial row.

| Gate | Result | Notes |
|------|--------|-------|
| Automated verification | `execute / skip / ask / defer` | Command, evidence, or unverified risk |
