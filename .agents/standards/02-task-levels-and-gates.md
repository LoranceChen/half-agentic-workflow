# Task Levels And Gates

This document owns Small / Medium / Heavy grading, collaboration pacing,
structure-health decisions, review delivery, and quality-gate choice. The
machine-readable route is `.agents/workflow.yml`.

## Task Levels

| Level | Typical Scope | Required Outcome |
|-------|---------------|------------------|
| Small | One file or a small text change; behavior is directly inspectable; no public contract, storage, lifecycle, or concurrency risk | Scoped change and final verification or unverified note |
| Medium | Multiple files with a clear boundary; local behavior change; needs a short plan | Short plan or `tasks/{task-id}/plan.md`, expected files, gates, and focused verification |
| Heavy | Cross-module or cross-repository work; public contract, storage, configuration compatibility, lifecycle, concurrency, release, rollback, or long-running collaboration risk | Required task workspace, risk-proportionate context, verification evidence, and closeout |

Use the smallest shape that preserves a trustworthy next action. File count is
evidence of scope, not an automatic reason to create phases or sub-requirements.

## Collaboration Default

Serious production work defaults to a half-agentic, reviewable Phase cadence.
The agent advances scoped technical work; people retain product goals, owner
decisions, cost and release choices, and acceptance of business, compatibility,
data, or production risk.

- A Phase is a unit a reviewer can understand, validate, continue, or stop.
- A Phase may live entirely in `plan.md`; a phase file is optional context.
- `Wxx` is an executable action inside a Phase, not an automatic review stop.
- At the end of a reviewable Phase, report diff summary, verification, residual
  risk, and the proposed next Phase.
- Split a smaller Phase when one Phase contains independent design changes,
  unrelated behavior, or too much context for one review.
- When implementation, review, or verification changes a design assumption,
  update the owning design or phase and expose a new checkpoint in `plan.md`.

Full-agentic execution requires explicit authorization. Record the concrete
boundary, excluded operations, and stop conditions in `plan.md` or the narrow
Phase / `Wxx`. Remote work, destructive changes, commits, pushes, and data
operations do not become authorized merely because full-agentic execution was
selected.

## Progressive Task Shape

| Need | Add |
|------|-----|
| Requirement, approach, and verification fit together | Plan-only task |
| Context becomes noisy but stays on the main line | `phases/Pxx-topic.md` |
| A Phase has multiple actions | `Wxx` checklist entries in `plan.md` |
| Design needs a human review snapshot | `design.md` or a focused design phase plus a plan gate |
| A topic needs independent requirement, design, plan, validation, and closeout | `requirements/Rxx-topic/plan.md` |
| Important repeated or high-risk implementation bug needs trace | `bugfix/BUGxx-topic.md` |
| Review, decision, handoff, or verification needs trace | `records/` or `evidence/` summary |
| Stable knowledge candidate appears | `docs-sync.md` |
| Non-blocking work remains valuable | Task `backlog.md` or project `backlog/` |

Do not promote a topic to `Rxx` because its notes are long. First consider a
smaller Phase, a phase context file, or a `Wxx` assessment item.

## Structure Health

A new responsibility, cross-layer dependency, duplicated logic, or repeated
patch pattern is evidence that an owner or abstraction boundary may be weak. It
does not automatically require a broad refactor.

Choose and explain one disposition:

1. The current owner and boundary remain correct; keep the change local.
2. Perform a narrow refactor inside the current Phase.
3. Insert a focused refactor or owner-reassessment Phase.
4. Ask the owner when stable project evidence cannot decide the boundary.

Half-agentic work surfaces this conclusion at the nearest natural Phase review.
Full-agentic work may decide within its recorded authorization and must preserve
the evidence and rationale.

## Bugfix Similarity And Review Convergence

These are engineering evidence principles, not numeric workflow triggers:

1. Repeated defects sharing a lifecycle owner, invariant, source of truth, or
   design assumption can indicate an incomplete upper-layer design even when
   their symptoms differ.
2. `BUGxx` is a trace container, not the unit used to count architecture
   signals. Count independent defect paths, not files, commits, attempts, or
   copied reports.
3. Defect breadth and review convergence are separate evidence. Same-cluster
   `Blocker` or `Required` findings after multiple actual fix boundaries suggest
   that local fixes have not yet demonstrated a complete boundary.
4. All scope-comparable reviews after one actual fix and before the next fix or
   closeout form one post-fix review window. Deduplicate the same defect path.
5. A final clean review supports current correctness but does not erase an
   earlier upper-layer design signal.
6. Upper-layer assessment moves at least one abstraction above the leaf fix and
   checks lifecycle ownership, source of truth, API contract, shared state
   machine or admission boundary, and adjacent paths with the same invariant.

An assessment records:

| Evidence | Required Conclusion |
|----------|---------------------|
| Cluster | Which findings share an owner, invariant, source of truth, or assumption |
| Breadth | Independent defect paths after deduplication |
| Convergence | Actual fix boundaries and post-fix windows, including the final state |
| Upper layer | Owner or contract checked above the leaf fixes and adjacent entry paths |
| Current correctness | Whether current findings are closed and evidence is sufficient |
| Recommendation | Local fix, design review, narrow refactor, `Rxx`, backlog, or another disposition |
| Risk | Residual risk and reopen condition for each accepted or deferred path |

In half-agentic mode, the agent provides evidence, recommendation, and risk; the
owner decides architecture expansion or risk acceptance. In explicitly
authorized full-agentic mode, the model may decide within scope and records its
disposition. Counts alone never make that decision.

Project backlog owns durable cross-task aggregation and deduplication. Detailed
attempts remain in the source task.

## Review Delivery

Review is a default model capability, not a mandatory standalone Phase.

| Layer | Trigger | Minimum Output |
|-------|---------|----------------|
| Model self-review | Every implementation change | Concrete finding, evidence gap, or residual risk only; no ceremonial plan gate |
| Explicit implementation review | User request or shared contract, lifecycle, storage, configuration, security, concurrency, release, or rollback risk | Findings or pass summary; `records/` only when trace is useful |
| Independent read-only review | A second perspective materially reduces risk or the user requests it | Independent conclusion without implementation writes |

Delivery may continue only when unresolved `Blocker` findings are zero, current
code health is not degraded, and every remaining item has a valid disposition.
Finding classes and evidence fields are owned by
`.agents/standards/07-code-review.md`.

## Quality Gates

Workflow is dynamic. Evaluate only relevant explicit gate candidates as
`execute`, `skip`, `ask`, or `defer`. Do not add a meaningless `skip` gate for
model self-review or other always-on capabilities.

| Result | Meaning | Minimum Requirement |
|--------|---------|---------------------|
| `execute` | Must run in this task | Concrete entry and completion signal |
| `skip` | Not applicable or lower value than cost | Short reason |
| `ask` | Requires an owner decision | Question, owner, stop point, and default risk |
| `defer` | Does not block delivery but remains valuable | Backlog owner or explicit reopen condition |

## Gate Decision Matrix

| Gate | Consider `execute` When | Consider `skip` When | Choose `ask` When |
|------|-------------------------|----------------------|-------------------|
| Requirement or design review | Scope, owner, compatibility, lifecycle, or architecture needs visible confirmation | The boundary is obvious, local, and reversible | Product meaning, owner, cost, or risk acceptance decides the outcome |
| Solution evaluation | Multiple plausible approaches or external evidence can change the design | One reversible approach is supported by stable local evidence | Value, cost, maintenance, or long-term ownership selects the option |
| Explicit implementation review | Shared behavior or a high-risk contract is affected | Local behavior is directly inspectable and focused verification is sufficient | Scope or risk acceptance is unclear |
| Independent review | A broad diff or second perspective can materially reduce writer bias | The change is local and existing evidence is sufficient | Reviewer scope or delegation needs owner authorization |
| Automated verification | A focused test, build, lint, or static check covers the risk | No behavior changed and static inspection is sufficient | The verification budget or environment owner is unclear |
| Remote verification | Local evidence cannot cover deployment or an external dependency | Local evidence is sufficient and remote cost exceeds value | Environment, release window, credentials, cost, or risk acceptance is unresolved |

Remote verification is a decision gate before it is an execution action. Only an
approved `execute` decision adds a remote `Wxx` and `evidence/` summary. A gate
does not authorize external research, delegation, deployment, credentials, or
data changes by itself.

### Reviewer-Only Matrix

Independent review becomes an explicit candidate only when a second perspective
has meaningful value. Local, low-risk, well-verified work creates no reviewer
gate and no ceremonial `skip` record.

| Risk Shape | Gate | Handling |
|------------|------|----------|
| High-risk behavior, broad diff, shared workflow / rule / skill, or cross-owner contract | `execute` | Use an independent read-only reviewer when the active runtime and authorization allow it |
| User explicitly requests independent review | `execute` | Keep the reviewer read-only and inside the requested scope |
| Risk shape or second-perspective value is unclear | `ask` | Return cost, scope, and risk acceptance to the owner |

Review findings route by the canonical class:

| Finding | Disposition |
|---------|-------------|
| `Blocker` | Close and verify in current scope, or insert an upstream blocking Phase |
| `Required` | Fix in the current item unless the owner explicitly accepts the exception |
| `Follow-up` | Task or project backlog with owner, scope, and revisit condition, or an independent Phase |
| `Nit` | Non-blocking formatter / lint work or explicit no-action |
| Independent lifecycle | Promote to `Rxx` because of lifecycle needs, not because of finding class alone |

Heavy closeout explicitly reconciles phase-local checklists, model self-review,
selected visible and independent reviews, verification evidence, docs / skills,
and backlog. A missing gate or evidence item is reported as unverified, never as
an implicit pass.

## Testing And Final Report

Testing follows behavior risk, not file count. Small documentation-only changes
may use static checks; Medium behavior changes use focused tests or build checks;
Heavy or high-risk work plans the smallest meaningful automated, integration,
black-box, or manual evidence. When verification cannot run, report the gap and
do not claim a pass.

Final reports include scope, changed files, actual verification, unverified
risk, and docs / skill / backlog handling appropriate to the task level. Bugfix
reports also explain symptom, root cause, wrong path, why the fix works, and
remaining risk.
