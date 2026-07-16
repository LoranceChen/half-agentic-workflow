---
name: agent-orchestration
description: Use when coordinating sub-agents, reviewer-only review, parallel exploration, or worker boundaries for a complex task.
argument-hint: "<task, plan, or review target>"
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(git status *), Bash(git diff *), Task
---

# Agent Orchestration

Use this skill when a task benefits from multiple agent roles or an independent review perspective.

Stable role, evidence, and write-boundary policy is owned by
`.agents/standards/04-multi-agent-collaboration.md`.

## Roles

| Role | Work | Writes Files |
|------|------|--------------|
| orchestrator | Owns plan, boundaries, integration, verification, and final report | yes |
| explorer | Read-only research over a narrow question | no |
| worker | Implements a clearly owned file set | yes, only owned files |
| reviewer | Read-only review of diff, docs, gates, and verification | no |

## When To Use

- The task spans multiple independent areas.
- A second perspective is needed to reduce context bias.
- The diff touches public contracts, shared workflow, docs structure, deployment, data, state lifecycle, or multiple owners.
- The user explicitly asks for sub-agent review.

## When Not To Parallelize

- Public contract, storage, schema, or owner boundary is not decided.
- Multiple workers would edit the same files.
- The task is small enough that orchestration overhead exceeds risk reduction.
- The worker would have to guess design decisions that belong to the owner.

## Start And Count

- Delegation must be triggered by the user, an applicable project policy, or an
  explicit task plan. A potentially parallel shape is evidence, not authority.
- After delegation is triggered, default to one sub-agent when no count is
  specified. More than one requires independent boundaries and a clear latency
  or risk-reduction benefit.
- Prefer reusing a returned sub-agent for a bounded follow-up instead of creating
  a new Agent for every question.

## Reviewer-Only Review

Use the Gate Decision Matrix in `.agents/standards/02-task-levels-and-gates.md` and the output contract in `.agents/standards/07-code-review.md`. When the recorded independent-review gate is `execute`, use this read-only flow:

1. Give the reviewer the exact scope.
2. Tell the reviewer not to modify files.
3. Provide task plan, changed files, and known verification.
4. Ask for findings first, ordered by `Blocker / Required / Follow-up / Nit`.
5. Require verification status, confidence, evidence path, impact, recommendation, disposition, and verification gaps.

Use the two standards for delivery policy and classification; this skill only supplies the reviewer boundary and prompt shape.

## Result Evidence

- Report a sub-agent conclusion only after it returns.
- Mark timeout, failure, or no response as `not returned`.
- Attribute integrated evidence as `orchestrator-local`, `subagent:<id>`,
  `artifact:<path>`, or `user-provided`.
- The orchestrator reviews returned diffs and runs integrated verification; a
  worker's local claim is not the final integration result.

## Worker Boundary Template

```markdown
You are not in an exclusive worktree. Do not revert or overwrite user or other agent changes.

Goal:
Owned files:
Forbidden files:
Must read:
Implementation requirements:
Verification:
Final output:
```

## Reviewer Template

```markdown
You are reviewer-only. Do not edit files.

Review scope:
Must read:
Check:
- owner boundary
- behavior and compatibility
- lifecycle / state / async risk
- docs and workflow consistency
- verification evidence and gaps
- whether business-specific content leaked into generic templates

Output:
- Findings, ordered by `Blocker / Required / Follow-up / Nit`, using the canonical evidence and disposition fields
- Open Questions
- Verification Gaps
- Risk Gate: `Result: blocked / changes-required / acceptable-residual-risk`, `Unresolved Blockers`, `Required Disposition`, and `Code Health`
```

## Do Not

- Do not report a sub-agent conclusion before it returns.
- Do not hide sub-agent findings because they are inconvenient.
- Do not start write-capable workers without owned files and forbidden files.
- Do not use parallel workers to decide ambiguous go/no-go questions.
