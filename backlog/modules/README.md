# Backlog Module Index

This directory maintains short tables by the target project's real stable areas. Short tables own the current discoverable state; details live under `items/` only when needed.

The kit ships only `category-template.md`. Copy or rename it to categories that match the project, such as a product domain, runtime area, client surface, data pipeline, operations area, or documentation workflow. These are examples, not a required taxonomy.

Table shape:

```markdown
| Item | Type | Status | Priority | Trigger | Details |
|------|------|--------|----------|---------|---------|
| {topic} | tech-debt | deferred | P2 | {reopen condition} | `../items/{category}/{topic}/README.md` |
```
