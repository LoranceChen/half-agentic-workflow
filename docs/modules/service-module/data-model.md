# Service Module Data Model Template

## Data Ownership

```text
source of truth
├── DB: <business tables>
├── State store / cache: <runtime state or cache>
├── Config: <typed config>
└── External API: <third-party owned data>
```

| Data | Owner | Storage | Lifecycle | Notes |
|------|-------|---------|-----------|-------|
| `<ExampleEntity>` | domain service | DB | create -> active -> archived | 持久化事实 |
| `<ExampleRuntimeState>` | application service | state store / cache | request start -> completed / expired | 运行态，可重建或过期 |
| `<ExampleConfig>` | config owner | config file / service config | deploy-time | 默认值在配置中，不在业务代码中散落 |

## Cache Rules

| Cache | Source Of Truth | Invalidation | Risk |
|-------|-----------------|--------------|------|
| `<local-cache>` | DB / config | reload / TTL / event | 过期数据影响读取一致性 |

## Migration Notes

- 新增字段：写默认值来源和兼容策略。
- 修改存储语义：写迁移、回滚和验证入口。
- 删除字段：写读写切换顺序和数据清理条件。
