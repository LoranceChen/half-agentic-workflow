# Architecture Docs

`docs/architecture/` 保存跨模块、跨服务、跨层级的稳定架构说明。

## 建议结构

```text
docs/architecture/
├── README.md
├── runtime-model.md
├── service-topology.md
└── data-ownership.md
```

## 写作粒度

- 写服务、模块、运行时层级、数据 owner、调用方向、验证入口。
- 不写局部变量、私有方法分支、临时参数。
- 涉及部署、存储、消息、缓存或跨服务调用时，用图或 ASCII 分组表达边界。

## 系统 / 模块架构示例

一个服务或模块可按以下架构层描述：

```text
caller / user interface
  -> entry adapter
      -> application coordinator
          -> domain owner
              -> persistence / external dependency
          -> asynchronous work
  -> observability / diagnostics
```

每层只写 owner 和约束，不展开具体业务需求。
