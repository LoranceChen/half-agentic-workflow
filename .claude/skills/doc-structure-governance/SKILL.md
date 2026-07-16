---
name: doc-structure-governance
description: Review or improve AGENTS.md, .agents, tasks, docs, and backlog structure with focus on owner boundaries, context cost, workflow clarity, and reusable knowledge promotion.
argument-hint: "<scope, directory, or structure concern>"
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(command -v *), Bash(git diff *), Bash(markdownlint-cli2 *), Bash(lychee *), Bash(./scripts/verify-kit-structure.sh)
---

# Doc Structure Governance

Use this skill when repository entry points, documentation owners, rules, skills, task workspaces, or a portable reference kit may be drifting.

## Read First

1. `AGENTS.md`
2. `.agents/workflow.yml`
3. `.agents/rules/development-guide.md`
4. `.agents/skills/README.md`
5. `.agents/standards/02-task-levels-and-gates.md`
6. `.agents/standards/12-document-system-governance.md`
7. `.agents/standards/13-concept-and-owner-review.md`
8. `tasks/README.md` only when task workspace shape is involved

Do not read archive, legacy, or historical task directories by default.

## Steps

1. Classify scope and edit budget, then list current owners and suspected overlaps.
2. Apply the three owner-review questions: is it a new concept, is it at the correct layer, and does its name describe one responsibility?
3. Ensure the entry path is short: `AGENTS.md` routes, the manifest selects a task, and `plan.md` selects the first unchecked action.
4. Ensure a selected item's `Latest handoff` is read before linked phase context, while neither record nor phase replaces top-level progress.
5. Check progressive expansion: Plan-only before phase files; phase files before `Rxx`; task-local evidence before stable promotion.
6. Keep stable knowledge in docs, reusable workflow in skills, current progress in tasks, and deferred work in backlog.
7. For a portable kit, remove project names, private paths, environment assumptions, sensitive data, and source-project operational policy.
8. Edit the narrowest owner and only the indexes that route to it. Search for stale routes and duplicate owner claims.
9. Run the kit structure script, then apply `doc-writing-style`'s Markdown gate
   to the changed files. Use `markdown-quality-tools` when a command is missing.

## Output

```markdown
Scope:
Classification:
Owner Changes:
Context And Recovery Check:
Portability Check:
Verification:
Residual Risk:
```

## Do Not

- Do not copy all source-project rules into a reference kit.
- Do not promote a one-time task record into a stable rule.
- Do not maintain the same procedure in a README, standard, template, and skill.
- Do not let archive, legacy, phase-local checklists, or handoff records become default recovery owners.
