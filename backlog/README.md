# Backlog

This directory owns deferred work that is valuable but not active.

Backlog is not archive and not a stable fact owner. Current deferred state lives here; original evidence can link to `tasks/`, `docs/`, or historical trace material.

## Read Strategy

| Need | Read |
|------|------|
| Check whether an area has deferred work | `00-index.md`, then `modules/README.md` |
| Evaluate a specific complex item | `items/{category}/{topic}/` |
| Reconcile a task bugfix architecture signal | Relevant category table, then items matching the same owner / invariant cluster |
| Promote an item to active work | Create `tasks/{task-id}/plan.md`, link the backlog source, and mark the backlog item `promoted` |
| Close completed item | Update the backlog current owner only; do not backfill old task/archive material |

Do not read all `items/` by default.

## Directory Shape

```text
backlog/
├── README.md
├── 00-index.md
├── modules/
│   ├── README.md
│   └── category-template.md
└── items/
    ├── README.md
    └── {category}/
        └── {topic}/
```

Rename or copy `category-template.md` for the target project's real stable areas. The kit does not prescribe foundation/business/common/specific categories. Simple items stay in category short tables; complex items get an `items/` page or directory.

## Item Status

| Status | Meaning |
|--------|---------|
| `candidate` | Valuable, not evaluated yet |
| `deferred` | Explicitly deferred until trigger conditions are met |
| `promoted` | Converted into an active task |
| `rejected` | Evaluated and rejected |
| `done` | Completed by later work |

## Item Shape

Use this shape either in a module short table or in a complex item detail page:

```markdown
## {Backlog Item}

| Field | Value |
|-------|-------|
| Type | future-feature / legacy-issue / tech-debt / cleanup / risk |
| Status | candidate / deferred / promoted / rejected / done |
| Source task | `tasks/{task-id}/` or historical trace path |
| Original context | `records/...` or `evidence/...` |
| Problem cluster | Shared module, owner, invariant, source of truth, or design assumption; omit for a standalone item |
| Similarity evidence | Independent defect paths, actual fix boundaries, and post-fix review windows; omit when not applicable |
| Architecture recommendation | Recommendation and rationale; omit when not applicable |
| Decision state | Owner pending / accepted, or full-agentic chosen disposition; omit when not applicable |
| Value | Why this remains worth doing |
| Deferred reason | Why it is not active now |
| Suggested entry | task / stable docs / workflow |
| Trigger | When to reopen |
| resolved_by | Fill with the task or doc that completed it |
```

## Closeout And Deduplication

Detailed bugfix attempts remain in the source task. Project backlog aggregates
only durable cross-task signals.

1. Read the relevant category table and matching items; do not scan all backlog
   items or historical tasks.
2. Match by owner, invariant, source of truth, or design assumption, not title
   keywords alone.
3. Update an existing problem cluster before creating another item.
4. Record independent defect-path evidence, post-fix convergence, shared
   assumption, recommendation, decision state, and reopen condition. Link the
   source task instead of copying its evidence.

Acceptance-critical incomplete work keeps the task active. Valuable non-blocking
work moves here. Work confirmed as not worth doing is rejected or cancelled
rather than kept as an ownerless idea.
