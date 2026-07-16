# Business Architecture Docs

`docs/business-architecture/` stores stable cross-module business architecture knowledge: aggregate boundaries, state models, orchestration dependencies, and module ownership.

## Suggested Structure

```text
docs/business-architecture/
├── README.md
├── how-to/
├── reference/
├── explanation/
├── decisions/
└── archive/
```

| Directory | Owns |
|-----------|------|
| `how-to/` | Operational guidance, such as how to choose module ownership |
| `reference/` | aggregate / domain owner / dependency / state indexes |
| `explanation/` | Business architecture model and design reasons |
| `decisions/` | Verified cross-module architecture decisions |
| `archive/` | Retired models or old dependency designs |

Temporary requirement boundaries stay in `tasks/`, not here.
