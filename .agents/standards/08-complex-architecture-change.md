# Complex Architecture Change

Complex architecture changes use progressive delivery rather than a single
large replacement. This standard owns the Phase and gate model for those
changes. `tasks/README.md` remains the owner of task workspace shape, and the
task-level standard remains the owner of task grading and collaboration mode.

## Applicability Signals

Use this standard when one or more of these signals materially affects the
work:

| Signal | Typical Evidence |
|--------|------------------|
| Cross-owner replacement | A runtime, protocol, data path, shared library, platform capability, or module boundary changes across multiple owners |
| Old and new paths coexist | A compatibility adapter, feature flag, staged migration, shadow path, or rollback path is required |
| Risk needs layered evidence | Unit, integration, compatibility, target-environment, observability, and rollback checks cannot be completed as one local proof |
| Work spans sessions or repositories | Recovery needs explicit Phases, handoff records, and source-of-truth decisions |
| Repeated review non-convergence | Same-cluster findings survive multiple actual fix boundaries and challenge an upstream assumption |

Do not select this mode from file count alone. A broad mechanical edit with one
owner and one verification boundary may remain a normal Heavy task.

## Core Flow

```mermaid
flowchart TD
    Boundary["Freeze goal, non-goals, owners, and invariants"] --> Slice["Choose first vertical slice"]
    Slice --> Implement["Implement one end-to-end path"]
    Implement --> Compare["Compare old/new behavior and failure paths"]
    Compare --> Learn["Update assumptions and migration checklist"]
    Learn --> Gate{"Phase gate satisfied?"}
    Gate -->|no| Refine["Fix locally or revisit owner/design boundary"]
    Refine --> Learn
    Gate -->|yes| Expand["Expand by risk class"]
    Expand --> Rollout["Exercise rollout and rollback matrix"]
    Rollout --> Retire["Retire compatibility path in a separate gate"]
```

The initial design freezes the goal, non-goals, stable invariants, ownership,
compatibility promise, first vertical slice, and highest-risk paths. It does not
pretend to know every later checklist item. Implementation and verification may
refine Phase order, shared abstractions, and the validation matrix; each
material change must update the owning design or phase and expose the real next
gate in `plan.md`.

## Ownership And Artifacts

| Artifact | Responsibility |
|----------|----------------|
| `plan.md` | Requirement, approach, top-level Phases, current next action, and gate decisions |
| `design.md` or design phase | Before/after boundary, owner and source-of-truth decisions, options, compatibility, rollout, and rollback |
| `phases/Pxx-topic.md` | One reviewable migration slice, local decisions, acceptance checks, and residual risk |
| `records/` | Review, handoff, decision, and Risk Gate summaries that need durable trace |
| `evidence/` | Focused command, environment, compatibility, observability, and rollback evidence |
| `docs-sync.md` | Verified stable knowledge awaiting promotion to its narrow `docs/` owner |
| `backlog.md` | Valuable non-blocking work with owner and reopen condition |

One source of truth must own each runtime decision, compatibility rule, data
state, and migration status. Adapters may translate between old and new
contracts, but must not silently become a second owner.

## Recommended Phase Pattern

Tailor the number of Phases to the project. Preserve these decision boundaries
instead of copying their numbers mechanically.

| Phase | Goal | Exit Evidence |
|-------|------|---------------|
| Boundary and decision | Confirm goal, non-goals, owners, invariants, compatibility, and release constraints | P0 decisions closed; before/after boundary and risk assumptions are reviewable |
| Foundation | Establish the smallest shared interface, adapter, lifecycle, or instrumentation needed by the slice | Initialization, failure, cleanup, and ownership behavior have focused evidence |
| First vertical slice | Move one real but controllable end-to-end path | Old/new semantic comparison passes, including errors and cleanup |
| Expansion by risk class | Apply the proven pattern to similar low-risk paths, keeping high-risk paths separate | Migration checklist and relevant automated or target-environment evidence pass |
| High-risk paths | Handle stateful, concurrent, externally integrated, irreversible, or compatibility-sensitive paths independently | Specialized failure, recovery, observability, and owner review gates pass |
| Rollout and rollback | Exercise staged enablement, mixed-version or mixed-state behavior, and reversal | Rollout/rollback matrix passes and stop conditions are observable |
| Compatibility retirement | Remove old paths, flags, adapters, data forms, and obsolete dependencies | Stability window and explicit retirement review pass; fallback is no longer required |

The first vertical slice is a learning boundary, not only a demonstration. If
it reveals a missing prerequisite, insert a focused Phase and update the design
rather than hiding extra work inside the slice.

## Validation Matrix

Plan the smallest relevant matrix before broad migration:

| Dimension | Questions |
|-----------|-----------|
| Semantics | Do old and new paths produce equivalent required outcomes, errors, and side effects? |
| Lifecycle | Are initialization, ownership transfer, cancellation, cleanup, retry, and shutdown explicit? |
| Compatibility | Which versions, schemas, APIs, configurations, or stored states may coexist, and for how long? |
| Failure and recovery | What fails closed, what may retry, what remains unknown, and how is a partial transition stabilized? |
| Observability | Can operators or maintainers distinguish old/new paths, migration state, failures, and rollback completion? |
| Rollout | What is the smallest enablement unit, stop condition, approval boundary, and evidence window? |
| Rollback | Which code, configuration, data, or external effects must reverse, and which effects are irreversible? |

Testing only the new happy path does not prove a migration. When an old path is
retained for rollback, test the selection mechanism and reversal path as first-
class behavior.

## Review Non-Convergence

Repeated same-cluster findings after multiple actual fix boundaries are
evidence that an earlier assumption, owner, or abstraction may be wrong. Review
count alone never mandates a refactor or pause. Apply the convergence contract
in standards 02 and 07, then record:

- the repeated finding cluster and independent defect paths;
- the upstream invariant, source of truth, lifecycle, or boundary examined;
- which original design assumption remains valid or is challenged;
- whether to keep the current boundary, refine the vertical-slice pattern,
  insert a prerequisite Phase, or revisit the architecture decision;
- which completed paths require re-verification;
- the recommendation, decision owner, stop state, and residual risk.

Half-agentic work returns architecture expansion and risk acceptance to the
owner. Explicitly authorized full-agentic work may decide within its recorded
scope and stop conditions.

## Stop And Rollback Conditions

Before expansion, identify observable conditions that stop rollout or force a
design review, such as invariant violations, incompatible mixed states,
unbounded retries, unavailable rollback evidence, unexplained old/new
differences, or ownership ambiguity. A stop condition pauses expansion; it does
not authorize destructive cleanup, deployment reversal, or data repair without
the authorization required by the target project.

Rollback claims must distinguish:

- code or configuration selection that can reverse immediately;
- data or protocol state that requires forward-compatible handling;
- external effects that need reconciliation;
- irreversible effects that require prevention, compensation, or explicit risk
  acceptance.

## Anti-Patterns

| Anti-Pattern | Risk | Preferred Response |
|--------------|------|--------------------|
| One-shot full replacement | Failures are hard to localize and reverse | First vertical slice plus reviewable expansion gates |
| New-path-only verification | Compatibility and rollback remain assumed | Old/new comparison and rollout/rollback matrix |
| Low- and high-risk paths in one batch | Ordinary failures obscure lifecycle or state risk | Separate expansion by risk class |
| Progress stored in logs or chat | Recovery starts from stale or incomplete context | Keep top-level next action in `plan.md`; link focused evidence |
| Repeated leaf patches without upstream assessment | The same owner or invariant may remain broken | Apply convergence evidence and revisit the proper boundary |
| Permanent compatibility adapter by accident | Transitional code becomes an unowned second architecture | Define retirement owner, criteria, and separate removal gate |
| Premature document explosion | Context becomes expensive and inconsistent | Use class-, module-, or path-level checklists; split only by lifecycle |

Closeout reconciles every Phase, accepted risk, compatibility promise,
rollout/rollback result, stable-doc candidate, and deferred item. Do not close a
complex architecture task while a fully migrated path still depends on an
unowned transitional mechanism.
