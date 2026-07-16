# Service Module Template

这是一个服务或模块文档样板，用来展示模块文档的精细度。内容是模板，不代表具体需求。

## Module Summary

| Item | Template |
|------|----------|
| Owner | `<team-or-owner>` |
| Runtime | `<JVM / Node / Go / other>` |
| Entry Services | `<gateway-service>`, `<app-service>` |
| Main Responsibility | 接收请求、执行业务编排、维护领域状态、暴露验证入口 |
| Not Responsible For | 产品规则拍板、一次性任务进度、临时排障日志 |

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
| Gateway | 协议接入、认证上下文、请求转发 | 领域状态 source of truth |
| Application Service | 用例编排、事务边界、幂等策略 | 直接解析全局配置 |
| Domain Service | 领域规则、状态流转、业务错误 | 网络协议细节 |
| Repository | DB / state store / cache / external storage access | 业务流程判断 |
| Scheduler / Worker | 定时任务、异步补偿、重试 | 用户同步请求语义 |

## Key Files

| File / Package | Purpose |
|----------------|---------|
| `<src>/gateway/` | 请求接入和协议适配 |
| `<src>/application/` | 用例编排和事务边界 |
| `<src>/domain/` | 领域对象、状态机、规则 |
| `<src>/repository/` | 持久化和缓存访问 |
| `<src>/config/` | typed config 和默认值入口 |
| `<tests>/` | 单元、集成和回归测试 |

## Related Docs

- `api.md`
- `data-model.md`
- `lifecycle.md`
- `verification.md`
