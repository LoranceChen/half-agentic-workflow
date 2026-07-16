---
name: code-review
description: Perform read-only review of a diff, commit range, or implemented task, prioritizing behavioral risks, compatibility, lifecycle, tests, and docs consistency.
argument-hint: "<diff, commit range, branch name, or tasks/{task-id}>"
allowed-tools: Read, Glob, Grep, Bash(git diff *), Bash(git status *), Bash(git log *), Bash(rg *)
---

# Code Review

Use this skill for read-only review of a diff, commit range, or implemented task.

## Read First

1. `AGENTS.md`
2. `.agents/workflow.yml`
3. `.agents/rules/development-guide.md`
4. `.agents/standards/02-task-levels-and-gates.md`
5. `.agents/standards/07-code-review.md`

## Rules

- Do not modify files.
- Focus on behavior risk, compatibility, concurrency, lifecycle, config, storage, tests, and docs consistency.
- Every finding must have evidence.
- Separate verified facts from static inference.
- Do not report generic "add more tests" unless there is a specific uncovered risk path.
- Use only `Blocker / Required / Follow-up / Nit` from the canonical review standard. `P0 / P1 / P2` is reserved for decision priority.
- Apply the delivery policy and Risk Gate conditions from the two standards; do not redefine them in this skill.
- Use `agent-orchestration` reviewer-only review when a second perspective is needed or the user asks for sub-agent review.
- When same-cluster findings cross actual fix boundaries, aggregate convergence evidence and perform an upper-layer assessment instead of adding only another leaf finding.

## Checklist

- Scope: Are changed files within intended boundaries?
- Correctness: Does behavior match requirements?
- Compatibility: Any protocol, storage, config, API, or data migration risk?
- Lifecycle: Any async, timer, callback, registry, or state ownership risk?
- Failure semantics: Are errors visible to callers?
- Tests: Is the smallest meaningful verification present or documented?
- Docs: Do task docs and stable docs match the implementation?
- Convergence: Do repeated findings share an owner, invariant, source of truth, or design assumption?

## Output

```markdown
Findings
- Class: Blocker | Required | Follow-up | Nit
  Verified: yes | no
  Confidence: high | medium | low
  Evidence:
  Impact:
  Recommendation:
  Disposition: fix-current | owner-accepted | backlog:<path-or-id> | no-action | pending-owner

Open Questions
- Question:
  Owner:
  Decision Priority: P0 | P1 | P2 | not-ranked

Verification Gaps
- Class: Blocker | Required | Follow-up
  Missing Evidence:
  Why It Matters:
  Suggested Check:

Verified
- Actual commands, tests, or artifacts used as evidence

Risk Gate
- Result: blocked | changes-required | acceptable-residual-risk
- Unresolved Blockers:
- Required Disposition:
- Code Health: improved | not-degraded | degraded
```

If no concrete issues:

```markdown
No concrete findings.

Open Questions
- ... | none

Verification Gaps
- ... | none

Risk Gate
- Result: blocked | changes-required | acceptable-residual-risk
- Unresolved Blockers: none | ...
- Required Disposition: none | ...
- Code Health: improved | not-degraded | degraded
```
