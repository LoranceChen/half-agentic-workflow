# Operations Docs

`docs/ops/` stores reusable troubleshooting paths, runbooks, incident summaries, evidence summaries, and FAQ.

Operations docs should stay low-output: prefer counts, samples, request IDs, time windows, and narrow commands over raw logs or full deployment YAML.

## Suggested Structure

```text
docs/ops/
├── README.md
├── runbooks/
│   └── {topic}/
│       ├── 00-index.md
│       ├── 01-symptoms.md
│       ├── 02-diagnosis.md
│       ├── 03-mitigation.md
│       └── 04-verification.md
├── incidents/
│   └── {YYYYMMDD-incident}/
├── bugfix/
│   └── {topic}.md
├── evidence/
├── faq/
└── archive/
```

| Type | Owns | Does Not Own |
|------|------|--------------|
| runbook | Reusable diagnosis and mitigation flow | One-off incident details |
| incident | One incident's current state, timeline, root cause, review | Reusable troubleshooting flow after closeout |
| bugfix | Reusable production-impacting root cause, fix, and verification summary | Task-local attempts or raw incident logs |
| evidence | Key command output summaries and artifact links | Large raw logs |
| faq | Frequent short answers | Full incident reasoning |
| archive | Retired or historical material | Default troubleshooting entry |
