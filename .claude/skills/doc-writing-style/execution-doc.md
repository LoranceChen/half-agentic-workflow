# Engineering Execution Documentation

Use this view when an engineer or Agent must implement, verify, recover, and
explain the work without relying on chat history.

## Required Context

| Context | Requirement |
|---------|-------------|
| Inputs | Requirement, design, stable owner, and task entry |
| Code owners | Relevant modules, interfaces, configuration, and tests |
| Decisions | Selected option, rejected alternatives, and owner |
| Work | Ordered, independently checkable steps |
| Verification | Commands, expected signals, and evidence location |
| Recovery | First next action, unverified risk, and do-not-touch scope |
| Closeout | Docs-sync, backlog, and promotion candidates |

Recommended sections are Background And Goal, Inputs, Evidence Owners,
Technical Decisions, Change Shape, Implementation Steps, Verification, Rollback
Or Recovery, Open Questions, and References.

Default to module, class, service, package, component, or subdomain granularity.
Expand to methods, fields, keys, or protocol details only when they define a
stable contract, risk boundary, unfinished item, or validation entry.
