# Multi-Agent Collaboration Contract

This standard owns stable role, evidence, and write-boundary policy. The
executable procedure belongs to `.agents/skills/agent-orchestration/SKILL.md`.

## Roles

| Role | Responsibility | Default Write Access |
|------|----------------|----------------------|
| Orchestrator | Plan, boundaries, integration, verification, and final report | Scoped project writes |
| Explorer | Answer one bounded research question | None |
| Worker | Implement an assigned, non-overlapping file set | Owned files only |
| Reviewer | Independently review a fixed scope | None |

## Start Conditions

- Parallel work must have independent questions or non-overlapping owned files.
- Public contracts, schema, storage compatibility, and shared lifecycle decisions
  are resolved serially before workers begin.
- A worker receives goal, owned files, forbidden files, inputs, verification, and
  output format.
- A reviewer receives scope and evidence but not a required conclusion.
- Explicit user or project authorization is still required when the active
  runtime does not allow implicit sub-agent use.

Once multi-agent work is triggered without an explicit count, start one
sub-agent by default. More than one requires a clear parallelism benefit and
independent boundaries; this default does not itself trigger delegation.

## Evidence

Only returned results may be reported as conclusions. Attribute integrated
facts as `orchestrator-local`, `subagent:<id>`, `artifact:<path>`, or
`user-provided`. A timeout or launch event is not a completed result.

The orchestrator reviews all returned changes, preserves unrelated worktree
changes, runs the integrated verification, and reports conflicts and unverified
risk.
