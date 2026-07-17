---
name: bugfix-evidence-chain
description: Diagnose and fix non-trivial bugs through symptoms, evidence, timeline, root cause, smallest fix, verification, and task-local bugfix notes.
argument-hint: "<bug report, failing test, log excerpt, or tasks/{task-id}>"
allowed-tools: Read, Glob, Grep, Write, Edit, Bash
---

# Bugfix Evidence Chain

Use this skill when a bugfix needs more than a one-line local correction.

## Trigger

- There is a failing test, log symptom, incident, or user-visible bug.
- Root cause is unclear.
- The fix touches state, storage, protocol, config, lifecycle, or cross-module behavior.
- A previous fix attempt failed or the same symptom repeated.

## Steps

1. Read the task / bug report and identify the symptom.
2. Reproduce with a failing test or concrete log evidence when possible.
3. Build a short timeline.
4. Identify source of truth for the affected state.
5. Separate direct root cause from preceding symptoms.
6. Make the smallest safe fix.
7. Run the smallest meaningful verification.
8. For repeated, high-risk, or task-blocking bugs, create or update `tasks/{task-id}/bugfix/BUGxx-topic.md`.
9. Update `plan.md` when the fix requires refactor, solution change, new validation gate, or deferred follow-up.
10. For repeated defects, cluster by shared owner, invariant, source of truth, or design assumption; count independent defect paths, not attempts or files, and apply the task-level upper-layer assessment.

## Output

```markdown
Symptom
Evidence
Timeline
Root Cause
Wrong Path
Fix
Verification
Residual Risk
Plan Impact
```

For a task-local bugfix note:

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

## Do Not

- Do not hide missing required identifiers, config, or source-of-truth data unless the owner explicitly accepts fallback.
- Do not silently change storage / protocol compatibility.
- Do not claim weak network, client bug, resource bug, or server bug without evidence.
- Do not paste large raw logs into hot docs; summarize and link or quote small evidence.
- Do not keep retrying the same fix without changing the root-cause hypothesis or plan gate.
- Do not use a `BUGxx` file or attempt count as an automatic refactor threshold.
