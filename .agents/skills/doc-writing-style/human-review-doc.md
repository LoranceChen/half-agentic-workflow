# Human Review Documentation

Use this view when a product owner, domain owner, technical lead, reviewer, or
stakeholder must decide whether and how work should proceed.

## Recommended Shape

```markdown
# Title

## One-Sentence Conclusion
## Review Decision
## Scope And Non-Goals
## Owner And Architecture View
## Options And Trade-Offs
## Data, Storage, Dependency, Or Lifecycle Changes
## Effort Band
## P0 / P1 / P2 Open Questions
## Risks And Recommended Next Step
## Evidence Owners
```

Lead with the conclusion, then the smallest useful diagram or comparison. Use
rough effort bands such as small, medium, large, or unknown; do not invent
precise estimates before key decisions are known.

When state, storage, public contracts, dependencies, deployment, or lifecycle
changes, apply `technical-rubric.md`. Keep implementation details in the
engineering-execution view. Open questions must remain aligned between both
views.
