---
name: ai-dev-workflow
description: Classify a task, identify its development stage and explicit recovery workspace, then route to the narrow next owner without generating the artifact itself.
argument-hint: "<request, task, or current-stage description>"
allowed-tools: Read, Glob, Grep
---

# AI Development Workflow Router

This skill answers four questions:

1. Is the task Small, Medium, or Heavy?
2. Was an explicit `tasks/{task-id}` workspace provided?
3. Which development stage is active?
4. Which owner, rule, or skill is next?

## Route

1. Read `.agents/workflow.yml`.
2. For recover, continue, or handoff requests, require an explicit task path.
3. On recovery, read `plan.md`, select its first unchecked item, read its
   `Latest handoff` before linked phase context, and apply the record's resume
   policy.
4. Without a workspace, classify the task through
   `.agents/standards/02-task-levels-and-gates.md`.
5. Resolve the requested step and owner from the manifest.

| Signal | Stage | Next Owner |
|--------|-------|------------|
| New feature, feasibility, scope, or impact | requirement | `.agents/rules/requirements-analysis.md` |
| Design or option decision | design | `.agents/skills/design-doc/SKILL.md` |
| Coding needs a recoverable plan | implementation plan | `.agents/rules/todolist-before-coding.md` |
| Context is too large for one Phase | decomposition | `tasks/README.md` |
| Pause or transfer | handoff | `.agents/standards/03-handoff-and-recovery.md` |
| Continue an existing task | recover | task `plan.md`, latest handoff, then linked context |
| Visible implementation review | review | `.agents/skills/implementation-review/SKILL.md` |
| Closeout and stable promotion | closeout | `.agents/rules/update-docs-after-development.md` |
| Reusable learning | learning | `.agents/rules/skills-maintenance.md` |

Do not scan archive or legacy directories to infer current work. Report the
classification, stage, workspace, and next owner, then immediately follow that
owner when the request authorizes action.
