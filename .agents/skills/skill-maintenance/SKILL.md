---
name: skill-maintenance
description: Decide whether repeated playbooks or prompts should become focused reusable skills, then update skill files and indexes consistently.
argument-hint: "<playbook path, skill path, or repeated workflow>"
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(./scripts/verify-skill-mirrors.sh)
---

# Skill Maintenance

Use this skill when deciding whether a repeated playbook or prompt should become a reusable skill.

The closeout trigger and owner choice are defined by
`.agents/rules/skills-maintenance.md`; this skill handles skill-specific
promotion and mirror validation.

## Trigger

- A playbook in `.agents/playbooks/` has been used repeatedly.
- A workflow has stable trigger conditions and output format.
- A repeated mistake should become a reusable process guard.

## Steps

1. Identify the repeated workflow and its trigger.
2. Check whether an existing skill already owns the topic.
3. If a skill is justified, create or update `.agents/skills/{name}/SKILL.md`.
4. Keep the skill executable: trigger, read-first files, steps, output, do-not rules.
5. Update `.agents/skills/README.md`.
6. If the team uses Claude Code project skills, sync the same `SKILL.md` to `.claude/skills/{name}/SKILL.md`.
7. Remove or demote stale playbook text only after the skill covers it.

## Output

```markdown
Candidate:
Existing Owner:
Decision: promote / keep-playbook / drop
Skill Path:
Trigger:
Validation:
```

## Do Not

- Do not create a skill for one-off work.
- Do not put stable module facts into a skill.
- Do not make a giant general-purpose skill; keep one skill focused on one reusable workflow.
