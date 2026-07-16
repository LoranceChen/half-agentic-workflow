# UI Module Template

Use this template for frontend or client-facing modules. It records stable product surface, state owner, API boundary, and verification entry.

## Module Summary

| Item | Template |
|------|----------|
| Owner | `<team-or-owner>` |
| Runtime | `<web / mobile / desktop / embedded>` |
| Entry Views | `<route-or-screen>` |
| Main Responsibility | Render user workflow, manage local interaction state, call stable APIs, expose verification entry |
| Not Responsible For | Backend source of truth, product rule decisions, one-off task progress |

## Boundary

```text
user interaction
  -> route / screen
      -> view component
          -> local state / form state
          -> API client
          -> analytics / telemetry
      -> visual / accessibility verification
```

| Layer | Owns | Does Not Own |
|-------|------|--------------|
| Route / Screen | User entry, navigation state, loading / empty / error states | Backend data ownership |
| Component | Layout, interaction, local validation, accessibility | API contract changes |
| API Client | Request shape, retry / error mapping, auth context | Product rule decisions |
| Local State | UI-only state and optimistic updates | Durable source of truth |
| Verification | Unit, interaction, visual, accessibility checks | Production monitoring |

## Stable Docs To Add When Needed

- `api-contract.md`: request / response, error semantics, compatibility.
- `state-model.md`: local state, cache, source of truth, invalidation.
- `verification.md`: unit, interaction, visual, accessibility, manual checks.
