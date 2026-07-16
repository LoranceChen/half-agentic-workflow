# Module Docs

`docs/modules/` 保存稳定模块说明。每个模块一个目录，模块文档描述长期有效的 owner、接口、数据、流程和验证入口。它不是需求池，也不记录当前实现进度。

## 建议结构

```text
docs/modules/
├── README.md
├── _template/
│   ├── README.md
│   ├── api.md
│   ├── data-model.md
│   ├── lifecycle.md
│   └── verification.md
└── <module-name>/
    ├── README.md
    ├── api.md
    ├── data-model.md
    ├── lifecycle.md
    └── verification.md
```

## 粒度原则

- `README.md` 写模块定位、边界、关键流程和入口文件。
- `api.md` 写外部接口、内部消息、错误语义和兼容约束。
- `data-model.md` 写 source of truth、缓存、持久化、配置和 owner。
- `lifecycle.md` 写状态流转、定时任务、异步回调、失败清理。
- `verification.md` 写最小测试、集成测试、黑盒检查和人工验证入口。

不要把模块文档写成需求文档。需求推进过程放 `tasks/{task-id}/`，验证后稳定下来的事实才进入模块文档。

## 示例

Start from `_template/`, which is neutral across backend, frontend, data,
library, infrastructure, and documentation projects. The other directories are
optional domain examples; delete any that do not match the target project.

| Template | Use When |
|----------|----------|
| `service-module/` | Backend, service, fullstack backend boundary, API / data / lifecycle modules |
| `ui-module/` | Frontend, client, screen, component, interaction, accessibility modules |
| `data-pipeline/` | Data ingestion, batch, stream, reporting, analytics, schema lineage modules |
| `docs-workflow/` | Documentation-only, knowledge-base, or process-governance projects |

Template depth follows the module's risk and maintenance needs. Do not create
empty interface, data, lifecycle, or verification files when that concept does
not apply.
