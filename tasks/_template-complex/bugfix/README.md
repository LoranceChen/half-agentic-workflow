# Task-Local Bugfix Records

Create `BUGxx-topic.md` only for an important repeated, high-risk, or
task-blocking bug whose evidence, root-cause movement, decision, and verification
must survive the current implementation step.

```markdown
# BUGxx <Topic>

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

The parent plan owns progress. A `BUGxx` record is evidence, not an automatic
refactor or `Rxx` threshold. Cluster repeated defects by shared owner, invariant,
source of truth, or design assumption, and keep cross-task aggregation in the
project backlog.
