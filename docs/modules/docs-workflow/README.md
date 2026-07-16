# Docs Workflow Module Template

Use this template for documentation-only or knowledge-base projects where the main artifact is structure, review flow, and stable ownership.

## Module Summary

| Item | Template |
|------|----------|
| Owner | `<team-or-owner>` |
| Runtime | `<docs site / repository docs / knowledge base>` |
| Entry Docs | `<README-or-index>` |
| Main Responsibility | Maintain stable knowledge owners, review flow, publication status, and recovery paths |
| Not Responsible For | Current task progress, raw evidence, unverified notes |

## Boundary

```text
reader goal
  -> index / entry doc
      -> stable topic owner
          -> examples / decisions / references
      -> task docs for active work
      -> backlog for deferred work
```

| Layer | Owns | Does Not Own |
|-------|------|--------------|
| Entry Index | Read order, topic routing, freshness status | Full topic detail |
| Topic Doc | Stable facts, owner boundary, examples, decisions | Current task progress |
| Task Docs | Temporary requirement, plan, evidence, review | Stable source of truth after promotion |
| Backlog | Deferred current state and reopen trigger | Historical archive |
| Review | Structure, duplicates, stale claims, missing owner | Rewriting every stable fact |

## Stable Docs To Add When Needed

- `owner-map.md`: source of truth map and read order.
- `review-checklist.md`: stale facts, duplicates, evidence, publication status.
- `promotion.md`: how task findings become stable docs, rules, skills, or backlog.
