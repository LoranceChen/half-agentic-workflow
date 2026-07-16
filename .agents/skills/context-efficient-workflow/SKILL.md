---
name: context-efficient-workflow
description: Use when the user input is vague, the task is long-running, output could be huge, or the agent needs to control context cost while still making progress.
argument-hint: "<task, error snippet, log fragment, or broad request>"
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(git status *), Bash(git diff *), Bash(rg *), Bash(sed *)
---

# Context Efficient Workflow

Use this skill to turn incomplete input into a scoped task while keeping context cost under control.

## Trigger

- The user gives a vague goal, partial error, broad "look at this", or unclear boundary.
- The task involves large logs, large diffs, long docs, dashboards, remote systems, or multiple phases.
- The conversation is long enough that recovery should rely on files, not chat memory.

## Principles

| Principle | Meaning |
|-----------|---------|
| Locate before reading | Use file lists, narrow search, and small ranges before opening large files |
| Assume low-risk defaults | Continue with safe local assumptions when the missing detail does not change semantics |
| Ask only for blocking decisions | Ask when a guess would change product meaning, write scope, safety, cost, or rollback |
| Evidence before certainty | Mark file-confirmed facts, static inference, user claims, and unverified risks separately |
| Persist durable context | Put task goals, gates, decisions, and recovery entry in `tasks/{task-id}/plan.md` or stable owners |

## Steps

1. Identify task mode: answer-only, plan-only, review-only, implementation, remote, or destructive.
2. State the assumed scope in one sentence when the input is incomplete.
3. Use low-output commands first: file lists, search hits, diff stats, small snippets, or sampled logs.
4. Read the narrow owner before expanding to adjacent files.
5. If the task becomes long, split by phase and keep the next action in `plan.md`.
6. Before reporting, separate confirmed facts, static inference, unverified gaps, and user-provided claims.

When an explicit task must cross contexts, route to
`workflow handoff tasks/{task-id}`. An omitted mode requests `auto`; a planned
safe transfer usually resolves to controlled, while explicit immediate-stop
intent or unknown in-flight state resolves to emergency. A persisted handoff
ends the current execution.

Without a task workspace, or if persistence fails, provide a short fallback
summary containing goal, current conclusion, changed files, key commands, next
action, do-not-touch scope, and unverified risk. Label a persistence failure
`not persisted`.

## Low-Output Defaults

| Need | Default |
|------|---------|
| Find files | `rg --files` or targeted file search |
| Find references | `rg -n -m 20 <pattern> <path>` |
| Inspect diff | diff stat first, then targeted file diff |
| Inspect logs | time window, keyword, request id, and small tail/sample |
| Inspect large docs | search headings first, then read local sections |
| Run tests | narrow module or test target; summarize the first useful failure |

## Must Ask

- Multiple interpretations are plausible and choosing one changes product or code behavior.
- The action writes to production, deletes data, changes access, deploys, rolls back, or spends material cost.
- The requested write scope is outside the current workspace or owner boundary.
- The agent cannot determine whether a risky gate should be `execute`, `skip`, `ask`, or `defer`.

## Output

```markdown
Mode:
Assumptions:
Scope:
Evidence:
Action Taken:
Verification:
Unverified Risk:
Next Step:
```

## Do Not

- Do not dump large logs, JSON, YAML, or diffs into task docs.
- Do not treat search hits as behavior proof; read the relevant owner section or code.
- Do not claim tests, builds, deployments, sub-agents, or remote actions completed without tool evidence.
- Do not keep durable task decisions only in chat.
- Do not continue original work after a successful explicit handoff.
