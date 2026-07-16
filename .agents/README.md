# .agents

This directory holds project-level Agent rules and reusable workflows. Keep entry points short; place detail in the narrowest owner.

| Path | Owns |
|------|------|
| `workflow.yml` | Machine-readable workflow route, recovery and handoff contract |
| `adapters/` | Tool-specific integration notes |
| `playbooks/` | Lightweight reusable prompts before they become skills |
| `rules/` | Always-on engineering rules and phase triggers |
| `standards/` | Stable process contracts, quality gates, and owner governance |
| `skills/` | Executable, reusable task workflows |

## Maintenance

- Put routing and identifiers in `workflow.yml`, not tutorial prose.
- Keep `rules/` brief; put stable explanations in `standards/` or `docs/`.
- Route task stages through the manifest and phase-trigger rules; do not hide a
  second workflow inside one broad skill.
- A root README routes. A `SKILL.md` is executable. Neither owns task progress.
- Promote a playbook only after repeated use demonstrates a stable trigger and workflow.
- When a route changes, update the narrow owner and the smallest index that points to it.
