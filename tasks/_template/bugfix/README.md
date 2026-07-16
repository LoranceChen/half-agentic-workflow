# Task-Local Bugfix Records

Create `BUGxx-topic.md` only when a repeated failed fix, high-risk regression, or task-blocking diagnosis needs an auditable root-cause trace. Simple compile failures and one-off local mistakes stay in the current `Wxx` note.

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

The parent `plan.md` still owns the blocking fix, refactor, decision, or validation step. A `BUGxx` record is evidence, not progress or an automatic refactor threshold. Cluster repeated defects by shared owner, invariant, source of truth, or design assumption rather than attempt count.
