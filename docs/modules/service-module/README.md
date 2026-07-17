# Service Module Template

这是一个服务或模块文档样板，用来展示模块文档的精细度。内容是模板，不代表具体需求。

This is a service or module documentation template showing the granularity of module docs. The content is a template and does not represent specific requirements.

## Module Summary

| Item | Template |
|------|----------|
| Owner | `<team-or-owner>` |
| Runtime | `<JVM / Node / Go / other>` |
| Entry Services | `<gateway-service>`, `<app-service>` |
| Main Responsibility | 接收请求、执行业务编排、维护领域状态、暴露验证入口 / Receive requests, orchestrate business logic, maintain domain state, expose verification entry |
| Not Responsible For | 产品规则拍板、一次性任务进度、临时排障日志 / Product rule decisions, one-off task progress, ad-hoc troubleshooting logs |

## Boundary

```text
client / external caller
  -> gateway layer
      -> application service
          -> domain service
              -> repository
              -> external client
          -> scheduler / async worker
```

| Layer | Owns | Does Not Own |
|-------|------|--------------|
| Gateway | 协议接入、认证上下文、请求转发 / Protocol adaptation, auth context, request forwarding | 领域状态 source of truth / Domain state source of truth |
| Application Service | 用例编排、事务边界、幂等策略 / Use-case orchestration, transaction boundary, idempotency policy | 直接解析全局配置 / Direct global config parsing |
| Domain Service | 领域规则、状态流转、业务错误 / Domain rules, state transitions, business errors | 网络协议细节 / Network protocol details |
| Repository | DB / state store / cache / external storage access | 业务流程判断 / Business flow decisions |
| Scheduler / Worker | 定时任务、异步补偿、重试 / Scheduled jobs, async compensation, retry | 用户同步请求语义 / Synchronous request semantics |

## Key Files

| File / Package | Purpose |
|----------------|---------|
| `<src>/gateway/` | 请求接入和协议适配 / Request handling and protocol adaptation |
| `<src>/application/` | 用例编排和事务边界 / Use-case orchestration and transaction boundary |
| `<src>/domain/` | 领域对象、状态机、规则 / Domain objects, state machines, rules |
| `<src>/repository/` | 持久化和缓存访问 / Persistence and cache access |
| `<src>/config/` | typed config 和默认值入口 / Typed config and defaults entry |
| `<tests>/` | 单元、集成和回归测试 / Unit, integration, and regression tests |

## Related Docs

- `api.md`
- `data-model.md`
- `lifecycle.md`
- `verification.md`
