# Data Pipeline Module Template

Use this template for data ingestion, transformation, reporting, analytics, or batch / streaming jobs.

## Module Summary

| Item | Template |
|------|----------|
| Owner | `<team-or-owner>` |
| Runtime | `<batch / streaming / scheduled / ad hoc>` |
| Entry Jobs | `<job-or-pipeline-name>` |
| Main Responsibility | Ingest data, transform records, maintain schema contracts, expose validation and replay entry |
| Not Responsible For | Upstream product decisions, downstream business interpretation, one-off task progress |

## Boundary

```text
source system
  -> ingestion
      -> validation
          -> transformation
              -> storage / table / index
                  -> consumer / dashboard / export
```

| Layer | Owns | Does Not Own |
|-------|------|--------------|
| Source Contract | Input schema, freshness, ownership, backfill policy | Consumer-specific interpretation |
| Ingestion | Read boundary, retry, idempotency, failure visibility | Source data correction |
| Transformation | Mapping, enrichment, filtering, schema evolution | Downstream UI behavior |
| Storage | Table / index / partition owner, retention, migration | Upstream lifecycle |
| Verification | Sample data, replay, reconciliation, freshness checks | Manual business approval |

## Stable Docs To Add When Needed

- `schema.md`: source schema, derived schema, compatibility.
- `lineage.md`: source -> transform -> storage -> consumer.
- `verification.md`: sample replay, reconciliation, freshness, backfill checks.
