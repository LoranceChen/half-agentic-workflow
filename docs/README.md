# Docs

This directory primarily owns stable project knowledge. It does not own task
progress, temporary decisions, raw evidence, active work, or deferred
implementation plans. `agent-practice/`, `sharing/`, and `legacy/` are explicit
non-stable teaching or historical subtrees whose README files define their read
boundaries.

| Area | Path | Default Read Policy |
|------|------|---------------------|
| Architecture | `docs/architecture/` | Read the relevant stable topic when architecture context is needed |
| Business architecture | `docs/business-architecture/` | Read the relevant cross-module business topic |
| Business modules | `docs/modules/` | Read the selected module, not the entire tree |
| Operations and troubleshooting | `docs/ops/` | Read for the selected incident or runbook |
| Framework internals | `docs/internals/` | Read only when internal mechanism detail is relevant |
| Agent practice tutorial | `docs/agent-practice/` | Teaching material; read for training or direct links |
| Technical sharing | `docs/sharing/` | Presentation material; not a workflow owner |
| Legacy standalone notes | `docs/legacy/` | Historical or unverified; never default-read |

Stable facts promoted from tasks should land in the narrowest owner here.
Process evidence stays in `tasks/{task-id}/evidence`; deferred work belongs in
`backlog/`.
