---
name: branch-merge-evaluation
description: Evaluate a branch or commit range for merge value, scope, behavioral risk, verification coverage, and merge conditions without changing history.
argument-hint: "<branch or OLD..NEW range>"
allowed-tools: Read, Glob, Grep, Bash(git branch *), Bash(git diff *), Bash(git log *), Bash(git status *)
---

# Branch Merge Evaluation

Use this skill for merge readiness and value, not as a substitute for a narrow
finding-oriented code review.

## Steps

1. Confirm the base and target. Default to the repository's documented primary
   branch only when the project makes that default explicit.
2. Inspect diff stat, name status, commit summary, and then the critical changed
   paths.
3. Group changes into the main objective, supporting changes, and unrelated or
   accidental scope.
4. Read the requirement or task context, stable owners, implementation, tests,
   migration or compatibility notes, and verification evidence.
5. Apply `implementation-review` to high-risk behavior paths. Select an
   independent reviewer only through the normal gate and authorization policy.
6. Evaluate benefits, drawbacks, public contracts, state or storage migration,
   lifecycle, dependencies, rollback, documentation, and missing tests.
7. Conclude `merge-ready`, `changes-required`, or `do-not-merge`, with explicit
   conditions and residual risk.

## Output

```markdown
Scope And Intent
Benefits
Risks And Findings
Compatibility And Migration
Verification Evidence And Gaps
Merge Conditions
Conclusion
```

Do not fetch, merge, rebase, commit, push, or rewrite history unless the user
separately authorizes that action.
