# Internals Docs

`docs/internals/` stores stable internal mechanism documentation. Daily feature work should not default-read this layer.

Use this layer when changing or explaining framework internals, storage internals, serialization, runtime communication, cache clients, schedulers, or similar low-level mechanisms.

## Suggested Structure

```text
docs/internals/
├── README.md
├── how-to/
├── reference/
├── explanation/
├── decisions/
├── {topic}/
└── archive/
```

| Directory | Owns |
|-----------|------|
| `how-to/` | How to modify or validate an internal mechanism |
| `reference/` | Internal API, protocol, config, log, metric, and state indexes |
| `explanation/` | Mechanism design and runtime model |
| `decisions/` | Verified internal design decisions |
| `{topic}/` | Topic-specific internals, optionally using the same substructure |
| `archive/` | Retired implementation notes |

If an internal fact affects external usage, promote the usage-facing part to `docs/architecture/`, `docs/business-architecture/`, or `docs/modules/`.
