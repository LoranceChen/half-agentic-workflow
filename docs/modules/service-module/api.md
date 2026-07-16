# Service Module API Template

## External API

| API | Caller | Request | Response | Error Semantics | Compatibility |
|-----|--------|---------|----------|-----------------|---------------|
| `<POST /v1/example>` | `<client-or-service>` | `<request DTO>` | `<response DTO>` | 业务错误返回结构化错误；技术错误记录日志并返回通用失败 | 新字段默认可选；删除字段需要迁移计划 |

## Internal Messages

| Message / Command | Sender | Handler | Purpose | Failure Handling |
|-------------------|--------|---------|---------|------------------|
| `<CreateExampleCommand>` | application service | domain service | 创建或更新领域状态 | 返回明确业务结果；技术异常向上抛出 |

## Contract Notes

- 字段命名、单位、默认值和兼容策略写在这里。
- 不复制 controller 或 handler 的完整代码。
- 如果接口只服务当前任务且未稳定，不进入本文件，先放 `tasks/{task-id}/`。
