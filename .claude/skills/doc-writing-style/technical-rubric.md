# Technical Change Rubric

Apply only the rows relevant to the change. Show the owner and change first,
then use a short table for risk and evidence.

| Dimension | Must Answer |
|-----------|-------------|
| Data model | Owner, scope, readers, writers, lifecycle, compatibility, and migration |
| Source of truth | Authoritative state, cache boundaries, reconciliation, and failure behavior |
| Storage | Object or schema shape, retention, consistency, concurrency, rollback, and cleanup |
| Public contract | Caller, versioning, compatibility, failure semantics, and rollout order |
| Module dependency | Allowed direction, new edge, abstraction owner, and alternative |
| Runtime lifecycle | Create, start, replace, stop, retry, cancel, delete, and cleanup transitions |
| Async / concurrency | Execution context, ordering, idempotency, race boundaries, timeout, and backpressure |
| Deployment | Affected units, configuration owner, rollout, observability, and rollback |
| Security / privacy | Trust boundary, authorization, sensitive data, audit, and retention |
| Verification | Smallest evidence for correctness, compatibility, recovery, and residual risk |

If a dimension does not apply, say so briefly instead of creating fictional
detail. Do not assume one storage system, framework, deployment model, or
programming language.
