---
name: requirement-planning
description: Turn vague requirements into scoped goals, owner boundaries, task level, quality gates, and a recoverable implementation plan before coding.
argument-hint: "<requirement, feature idea, or tasks/{task-id}>"
allowed-tools: Read, Glob, Grep, Write, Edit
---

# Requirement Planning

Use this skill when a vague request needs to become a clear task plan before implementation.

The always-on trigger and task-workspace boundary are owned by
`.agents/rules/requirements-analysis.md`; this skill performs the reusable
planning procedure after that route is selected.

## Trigger

- The requirement is ambiguous or mixes goals, constraints, implementation, and acceptance.
- The user asks for a plan before coding.
- The task needs a recoverable workspace under `tasks/{task-id}/`.

## Steps

1. Restate the goal in one sentence.
2. Separate in scope, out of scope, assumptions, and open questions.
3. Identify owner boundaries: product, caller, service/module, data, verification.
4. Classify task level using `.agents/standards/02-task-levels-and-gates.md`.
5. If the solution is not obvious, invoke `solution-evaluation` before implementation.
6. If a do / do-not decision depends on value, owner boundary, cost, release risk, or long-term maintenance, record an `ask` gate.
7. Create or update `tasks/{task-id}/plan.md` when recoverability matters.
8. Add phase docs only when requirement, design, or validation context becomes noisy.
9. Add quality gates only when risk justifies them.

## Output

```markdown
Goal
Scope
Out Of Scope
Owner Boundary
Open Questions
Task Level
Plan
Quality Gates
Verification
```

## Do Not

- Do not start implementation before scope and acceptance are clear when the user requested planning.
- Do not invent product decisions; mark them as open questions.
- Do not create heavy task structure for a small task.
- Do not let current project implementation habits be the only evaluated option when the solution is uncertain.
