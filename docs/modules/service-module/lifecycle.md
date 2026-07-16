# Service Module Lifecycle Template

## State Flow

```text
NEW
  -> VALIDATING
  -> ACTIVE
  -> COMPLETED
  -> ARCHIVED

failure:
  VALIDATING -> FAILED
  ACTIVE -> CANCELLED
```

| State | Owner | Entered By | Exit Condition | Cleanup |
|-------|-------|------------|----------------|---------|
| `NEW` | application service | request accepted | validation starts | none |
| `ACTIVE` | domain service | domain transition | completion / cancellation | release runtime state |
| `COMPLETED` | domain service | successful finalization | archive policy | clear temporary cache |
| `FAILED` | application service | validation or technical failure | retry or manual handling | record failure reason |

## Async And Jobs

| Job / Callback | Trigger | Owner | Idempotency | Failure Handling |
|----------------|---------|-------|-------------|------------------|
| `<retry-job>` | schedule / event | worker | idempotency key | retry with cap; escalate after threshold |

## Notes

- 状态 owner 必须明确。
- 同步请求、异步任务、补偿任务分开写。
- 清理逻辑写条件，不写具体代码分支。
