# Document System Governance

This document owns the boundaries between repository entry points, workflow contracts, task context, stable knowledge, and deferred work. It does not replace the detailed steps in a skill.

## Owner Layers

| Layer | Owns | Does Not Own |
|-------|------|--------------|
| `AGENTS.md` | Short cross-tool bootstrap, safety, and owner routes | Workflow prose, task status, long tutorials |
| `.agents/workflow.yml` | Machine-readable paths, workflow steps, and recovery contract | Long explanations or examples |
| `.agents/rules/` | Always-on short rules and triggers | One-off task notes or large procedures |
| `.agents/standards/` | Stable process contracts and shared semantics | Current task progress |
| `.agents/skills/` | Reusable executable workflows | Stable module or product facts |
| `.agents/playbooks/` | Lightweight reusable material before skill promotion | A competing stable process owner |
| `tasks/{task-id}/` | Current plan, phase context, evidence, records, and local decisions | Stable architecture or module documentation |
| `docs/` | Verified architecture, operations, module, and internal knowledge | Active execution progress or raw logs |
| `backlog/` | Deferred work that is still current and discoverable | Archive or stable technical facts |
| archive / legacy | Historical evidence | Default recovery entry |

## Rules

- One fact has one canonical owner. Other files link to it, state a local override, or give a bounded example.
- YAML expresses routes and contracts; Markdown explains intent, decisions, and examples.
- `plan.md` owns top-level task progress. Linked phase files, evidence, records, and sub-requirements add local context only.
- Task status derives from active or archive location plus the plan checklist;
  do not add a second mutable status owner.
- A stable fact discovered during task work is first recorded in `docs-sync.md`, then promoted after validation unless the user explicitly requested the stable owner change.
- Use the smallest document shape that makes the next action and acceptance clear. Do not create a multi-file process merely because a note is long.
- Root indexes route readers; they do not mirror directory trees or repeat complete skill procedures.
- Archive and legacy material remain readable by explicit link or request, but are not default context.
- Personal Agent configuration, credentials, plugins, telemetry, and external
  endpoints are tool-local settings, not portable workflow policy.

## Promotion Decisions

| Candidate | Promote To |
|-----------|------------|
| Stable architecture, module, operations, or internal fact | Narrowest `docs/` owner |
| Always-on guard or coding rule | `.agents/rules/` |
| Shared task-level contract | `.agents/standards/` |
| Repeated, triggerable workflow | `.agents/skills/{name}/SKILL.md` |
| Deferred but still valuable work | task `backlog.md` or project `backlog/` |
| One-time reasoning or raw evidence | Current task phase, `records/`, or `evidence/` |

## Structure Review

When changing repository documentation, check that entry points stay short, the manifest requires an explicit task workspace, and no progress owner competes with `plan.md`. Search for stale routes and duplicate owner claims after an edit. Keep changes project-independent in a reusable kit: use placeholders, avoid private paths and environments, and never include secrets or sensitive data.
