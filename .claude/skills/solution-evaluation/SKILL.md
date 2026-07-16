---
name: solution-evaluation
description: Use before implementation when a requirement needs option comparison, external best-practice research, paper or domain research, owner decisions, or go/no-go gates.
argument-hint: "<requirement, design question, or tasks/{task-id}>"
allowed-tools: Read, Glob, Grep, Write, Edit
---

# Solution Evaluation

Use this skill to keep design thinking wider than the current repository while still landing on project-specific decisions.

## Trigger

- The solution is not obvious or multiple options are plausible.
- The work introduces a new workflow, architecture boundary, toolchain, data model, public contract, or collaboration pattern.
- The decision is a "do / do not do" judgment involving value, cost, risk, owner boundary, or long-term maintenance.
- The current codebase may bias the agent toward existing implementation habits.

## Core Rule

```text
Current project constraints
-> Community best practices
-> Related papers / domain research
-> Candidate options, counterexamples, failure modes
-> Project owner / cost / risk / verification decision
```

External sources expand thinking; they do not automatically decide production design.

## Steps

1. Restate the decision and success criteria.
2. Read current project constraints: owner, architecture, compatibility, data, deployment, and verification limits.
3. Bring in external perspective:
   - community best practices for mature patterns and known pitfalls;
   - related papers, domain research, or technical reports for abstractions, metrics, and failure modes.
4. Produce at least two options when feasible, including "do not do now" or "demo first" when relevant.
5. Compare options by value, fit, migration cost, reversibility, risk, verification, and owner decision.
6. Mark each gate as `execute`, `skip`, `ask`, or `defer`.
7. If the decision depends on product value, owner boundary, release risk, cost, or long-term maintenance, use `ask` instead of pretending the AI can decide.

## Output

```markdown
Decision:
Project Constraints:
External Best Practices:
Research / Papers:
Options:
Option Comparison:
Recommended Path:
Ask Gates:
Verification Plan:
Residual Risk:
```

## Do Not

- Do not implement before the design decision is reviewable.
- Do not cite external practice as proof it fits this project.
- Do not turn uncertain research into a guaranteed production conclusion.
- Do not let the current repository's existing style be the only evaluated option.
- Do not treat this skill as authorization for network access, paid research,
  external messages, or publication; follow the active runtime and project
  policy.
