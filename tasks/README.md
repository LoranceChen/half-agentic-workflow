# Tasks

`tasks/` stores active, recoverable engineering context. It is not the stable
knowledge base and archive is not a current-work index.

## Entry And Recovery

Continue only from an explicit task path:

```text
tasks/{task-id}
```

1. Read `plan.md`.
2. Select its first unchecked top-level checklist item.
3. If that item has a `Latest handoff`, read the record first and apply its
   `continue` or `stabilize-first` policy.
4. Then read the linked phase, sub-requirement, evidence, record, or bugfix
   context needed for that selected item.
5. Continue the selected plan item. Linked context never chooses another global
   action.

Do not discover current work by scanning archive, legacy, a task-root
`handoff.md`, or every file under `records/`.

## Fixed Skeleton, Flexible Expansion

| Fixed | Flexible |
|-------|----------|
| Continuation names `tasks/{task-id}` | A task may stay plan-only or add phases, bugfix, records, evidence, docs-sync, backlog, or sub-requirements |
| `plan.md` is read first | A Phase can have no file, one file, or several focused context files |
| First unchecked item is the next action | `Wxx` items express executable work inside a Phase |
| Latest handoff is read before linked context | A record captures transition context without becoming progress |
| `plan.md` owns top-level progress | Phase-local checkboxes can express local acceptance only |
| Normal recovery never scans historical roots | An independent workstream can become `requirements/Rxx-topic/plan.md` |

Do not choose a heavier shape because one note is long. Split sections, a
smaller Phase, a phase file, or `Wxx` steps first. Promote to `Rxx` only when the
topic needs its own lifecycle.

## Core Shape

Every task starts with one file:

```text
tasks/{task-id}/
└── plan.md
```

Required headings are exact and come from `.agents/workflow.yml`:

```markdown
## Requirement

## Approach

## Plan
```

`Key Requirements` and `Quality Gates` are recommended for Medium and Heavy
work. A useful plan answers:

| Question | Owner |
|----------|-------|
| What problem and completion boundary are current? | `Requirement` |
| What approach, scope, and primary risk are chosen? | `Approach` |
| What must be true before closeout? | `Key Requirements` |
| What happens next? | First unchecked item under `Plan` |
| What volatile transition context exists? | Current item's optional `Latest handoff` |
| Which relevant gates execute, skip, ask, or defer? | `Quality Gates` |

For non-trivial work, group execution under reviewable Phase headings instead of
maintaining a flat file checklist.

## Naming

| ID | Meaning | Location |
|----|---------|----------|
| `Pxx` | Reviewable Phase or Phase gate | Heading and optional checklist item in parent `plan.md` |
| `Pxx.y` | Inserted sub-phase discovered during execution | Parent `plan.md`; optional `phases/Pxx-y-topic.md` |
| `Wxx` | Executable work inside the current Phase | Parent `plan.md` checklist |
| `Rxx` | Independent sub-requirement | `requirements/Rxx-topic/plan.md` |
| `BUGxx` | Important task-local bugfix trace | `bugfix/BUGxx-topic.md` |
| `Bxx` | Deferred work | Task `backlog.md` or project `backlog/` |

Use Phase boundaries for half-agentic review. A `Wxx` is not an automatic human
stop. If the work cannot be reviewed as one Phase, split a smaller Phase rather
than turning every `Wxx` into a review gate.

Keep published IDs stable when practical. Gaps are cheaper than rewriting old
records and links.

## Progressive Expansion

| Need | Add |
|------|-----|
| Requirement, design, or validation context is noisy | `phases/Pxx-topic.md` linked from the selected item |
| One Phase has multiple executable actions | Multiple `Wxx` items in parent `plan.md` |
| High-risk design needs human review | `design.md` or a focused design phase plus a plan gate |
| Design changes during implementation | Update the owning design / phase, then insert a refinement gate before continuing |
| Independent review is selected | A concrete review `Wxx`; add `records/` only when trace is useful |
| Remote verification may be useful | A decision `Wxx` first; after approval, an execution `Wxx` and `evidence/` summary |
| Important bug or repeated fix needs root-cause trace | `bugfix/BUGxx-topic.md` plus a plan `Wxx` when it changes progress |
| Stable docs, rule, or skill candidate appears | `docs-sync.md` |
| Non-blocking local work remains valuable | `backlog.md` |
| A topic needs independent plan, validation, defer, and closeout decisions | `requirements/Rxx-topic/plan.md` |

The plan is adaptive. A new prerequisite, review finding, design change, or
verification gate can insert `Phase 2.1` before the original next Phase. Update
the first unchecked item so recovery follows reality, not the original forecast.

## Phase Or Sub-Requirement

Before creating `Rxx`, answer:

```text
Candidate next work: <topic>
Is it still on the parent task's main execution line?
Can it close as one reviewable Phase with the same requirement, design owner,
and verification budget?
Does it need independent requirement, design, plan, validation, defer/closeout,
or a different owner?
Will completing or deferring it change whether the parent task can close?
Decision: keep in Phase / split smaller Phase / create Rxx / defer.
Reason:
Next checklist update:
```

When unclear, first add an assessment item:

```markdown
- [ ] Wxx Decide whether <topic> stays in this Phase or becomes `Rxx`.
```

The assessment then replaces or follows itself with the real Phase, `Wxx`,
`Rxx`, or backlog entry.

## Dynamic Gates And Design

Relevant explicit gate candidates receive `execute`, `skip`, `ask`, or `defer`.
Only `execute` becomes an execution item. `defer` needs a backlog owner or reopen
condition. Do not add ceremonial gates for always-on model self-review.

Use `Dxx` decisions only for high-risk, reusable, or revisit-worthy choices. A
standalone `design.md` owns its decision index when present; otherwise the owning
phase does. The parent plan keeps only the decision ID, outcome, and next action.

A design is a current review snapshot, not a frozen upfront artifact. New
lifecycle, owner, compatibility, deployment, or verification facts update the
owning design and create a visible plan checkpoint before execution continues.

Remote verification is a decision before an action. Record expected value,
cost, and residual risk first. Only an approved decision adds remote execution
and an `evidence/YYYYMMDD-topic.md` summary.

## Task-Local Bugfix Records

Do not create a `BUGxx` for an obvious one-line correction or a single local
test failure whose cause and fix fit in the current `Wxx`. Create one when:

- repeated fix or review evidence is material to root-cause movement;
- the hypothesis, owner boundary, source of truth, or validation strategy
  changes;
- the bug affects a public contract, storage, configuration compatibility,
  lifecycle, concurrency, rollout, rollback, or shared behavior;
- review finds a regression worth explaining after closeout; or
- the task may need refactor or solution replacement.

`BUGxx` is evidence, not progress or an automatic refactor threshold. The parent
plan keeps the blocking fix, assessment, or decision item. Apply the similarity
and convergence principles in the task-level standard; project backlog owns
cross-task aggregation and deduplication.

Minimal shape:

```markdown
# BUG01 <Topic>

## Symptom
## Evidence
## Timeline
## Root Cause
## Wrong Path
## Fix
## Verification
## Residual Risk
## Plan Impact
```

## Phase Files And Local Checklists

A phase file contains only its local goal, needed requirement or design detail,
acceptance, validation notes, and decisions. It does not mirror implementation
branches or own global progress.

Use phase-local checkboxes only for acceptance expected to close with the linked
parent item. Optional examples and future candidates are bullets or backlog
entries, not unchecked boxes.

Before completing a linked parent item or task closeout, resolve every relevant
unchecked local item by exactly one action:

1. Complete it.
2. Promote it to a new unchecked parent plan item.
3. Defer it to task or project backlog with a reopen condition.
4. Rewrite it as a non-progress note when informational.

A plan cannot be fully checked while required work survives only in a phase.

## Records, Evidence, And Handoff

Records and evidence summarize conclusions. Do not paste raw logs, full command
output, large configuration dumps, or full diffs into hot task context.

Every explicit handoff creates an immutable record:

```text
tasks/{task-id}/records/YYYYMMDD-HHMMSS-xxxxxxxx-handoff.md
```

Expose only its newest pointer under the current first unchecked item:

```markdown
- [ ] W05 Continue implementation: `phases/P02-implementation.md`
  - Latest handoff: [{handoff-id}](records/{handoff-id}-handoff.md)
```

If the same item is handed off again, replace its pointer and retain old records.
If a handoff is requested with no unchecked item, add the smallest closeout or
emergency stabilization item before attaching it. Never create an orphan record.

Mode selection, schema, concurrency, persistence failure, safety, and recovery
validation are owned by `.agents/standards/03-handoff-and-recovery.md`.

## Status And Root Hygiene

Status derives from directory location and the top-level plan checklist. Do not
add a second status field that can drift.

| State | Location And Contract |
|-------|-----------------------|
| Active | Direct `tasks/{task-id}/` child with exact required headings and at least one unchecked top-level item |
| Closeout candidate | Direct child with no unchecked top-level item; local checklists, docs-sync, backlog, and links still need reconciliation |
| Completed | `tasks/archive/completed/{task-id}/`; relevant work completed or explicitly deferred |
| Cancelled | `tasks/archive/cancelled/{task-id}/`; closeout explains why work stops |
| Superseded | `tasks/archive/superseded/{task-id}/`; closeout links the replacement owner or task |

When archiving, update current-owner links to the new repository-root path.
Preserve historical notes unless they still point to the removed active path.

## Closeout

1. Resolve phase-local checklists.
2. Mark each plan item completed, deferred, or otherwise disposed.
3. Confirm relevant bugfix and review evidence has a conclusion,
   recommendation, decision state, and residual risk.
4. Process `docs-sync.md` when present.
5. Reconcile durable deferred work with an existing project backlog cluster
   before creating a new item.
6. Move the workspace to
   `tasks/archive/{completed,cancelled,superseded}/{task-id}/`.

A fully checked plan must not remain in the active task root.

## Templates

- `tasks/_template/plan.md`: minimal recoverable task.
- `tasks/_template-complex/plan.md`: worked Phase-based shape.
- `tasks/_template-complex/design.md`: optional design review snapshot.
