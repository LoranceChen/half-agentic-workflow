# {Task Title} Design Review

> Task entry: `plan.md`
> Document role: current human-review design snapshot.
> Execution context belongs to `plan.md` and `phases/`; verification evidence belongs to `evidence/`.
> This document is not frozen. If implementation, review, or verification changes an assumption, update this document or the owning phase and insert a design refinement gate in `plan.md`.
> Writing and technical-change checks are owned by `.agents/skills/doc-writing-style/`.

## One-Line Conclusion

{Can this be done, what approach is recommended, and what is the largest risk?}

## Review Summary

| Item | Conclusion |
|------|------------|
| Feasibility | {feasible / not recommended / needs confirmation} |
| Current Scope | {scope entering implementation or verification} |
| Out Of Scope | {explicitly deferred or excluded scope} |
| Largest Risk | {risk reviewer must judge} |
| Review Gate | {execute / skip / ask / defer; update `plan.md` if design changes} |

## Scope Boundary

```text
In scope
├── {W1}
└── {W2}

Out of scope
├── {B1}
└── {B2}
```

## Architecture / Flow

Primary view: {layered architecture / deployment / module ownership / runtime flow / data ownership / lifecycle / class relation}.

```mermaid
flowchart TB
    Existing["Existing owner / existing"]
    Changed["Changed owner / modified"]
    New["New owner / new"]
    Existing --> Changed
    Changed --> New
```

## Data / Storage / Dependency Changes

If no data, storage, protocol, config, lifecycle, deployment, or dependency change exists, write `Not applicable`.

| Data / State / Dependency | Owner | Change | Lifecycle | Risk |
|---------------------------|-------|--------|-----------|------|
| {name} | {owner} | {existing / modified / new} | {lifecycle} | {risk} |

## Decisions

Use `Dxx` only for high-risk, reusable, or revisit-worthy decisions. If this file exists, it owns the `Dxx` index.

| ID | Question | Current Decision | Gate Result | Evidence | Follow-up |
|----|----------|------------------|-------------|----------|-----------|
| D01 | {decision question} | {decision} | {execute / skip / ask / defer} | {reason / source} | {plan / evidence / backlog / revisit} |

## Risks

| Risk | Mitigation | Residual Risk |
|------|------------|---------------|
| {risk} | {mitigation} | {residual risk} |

## Review And Execution Entries

| Purpose | Entry |
|---------|-------|
| Progress and recovery | `plan.md` |
| Requirement / design phase | `phases/P01-requirement-and-design.md` |
| Implementation context | `phases/P02-implementation.md` |
| Verification and closeout | `phases/P03-verification-and-closeout.md` |
