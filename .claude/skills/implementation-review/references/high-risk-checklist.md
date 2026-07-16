# Generic High-Risk Review Checklist

Load only the sections relevant to the reviewed diff.

## Public Contracts And Compatibility

- Request, response, event, schema, configuration, and persisted-state changes
  preserve or explicitly migrate existing readers and writers.
- Failure semantics remain visible and version or rollout order is safe.

## Ownership And Lifecycle

- State has one authoritative owner and every create, start, replace, stop,
  cancel, delete, retry, and cleanup path preserves its invariants.
- Registration, callbacks, listeners, timers, and background work do not outlive
  dependencies or capture stale state.
- Construction and dependency injection do not expose partially initialized
  objects or change evaluation timing accidentally.

## Async, Concurrency, And Resources

- Ordering, idempotency, timeout, retry, race, lock, queue, and backpressure
  behavior is explicit.
- Cancellation and failure release resources; unbounded work, memory, handles,
  connections, or retries have a defensible limit.

## Storage, Configuration, And External Effects

- Source of truth, cache, migration, consistency, cleanup, and rollback are
  distinguishable.
- Missing or invalid configuration fails with an intentional policy.
- Remote calls, credentials, data writes, and other external effects remain
  within authorization and observability boundaries.

## Verification And Documentation

- The smallest meaningful verification covers the changed risk path and failure
  semantics.
- Test doubles do not hide lifecycle or integration behavior that matters.
- Task context, stable docs, migration notes, and rollback instructions match
  the implementation or clearly state the gap.
