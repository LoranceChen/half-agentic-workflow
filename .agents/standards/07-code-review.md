# Code Review Contract

本文是 Half-Agentic Workflow 的 Review finding 分类、证据语义和输出 gate owner。`.agents/standards/02-task-levels-and-gates.md` 负责是否可继续交付的政策，`.agents/workflow.yml` 只编码机器规则，review skills 和 playbooks 只实现本契约。

Review 从 diff 出发，但必须沿真实行为追到足以判断 lifecycle、state owner、初始化、注册、依赖、失败和清理语义的位置。同一 owner、invariant、source of truth 或 design assumption 下的 finding 不应被当成互不相关的叶子问题。

## Convergence Evidence

当 same-cluster finding 跨越多个 actual fix boundary 时，Review 还要记录：

- actual fix boundary 与 scope 可比的 post-fix review window；
- 去重后的独立 defect path；
- 共享 lifecycle owner、invariant、source of truth、API contract 或 design assumption；
- 上移一个抽象层后检查过的 owner 和相邻入口；
- 当前 correctness、recommendation、residual risk 与 decision state。

最终 clean Review 可以证明当前 scope 收敛，但不会抹掉此前暴露的 upper-layer design signal。Review 次数本身不自动决定 refactor、`Rxx`、backlog 或暂停；处置由 task-level standard 与当前 collaboration mode 决定。

## Finding Classes

| Class | Meaning | Current Disposition |
|-------|---------|---------------------|
| `Blocker` | 破坏关键不变量，或形成不可接受的生产、数据、安全、兼容、并发、生命周期或资源风险 | 关闭并验证后再推进 |
| `Required` | 明确影响正确性、可维护性或验证可信度，但未达到立即阻断级风险 | 原则上当前修复；例外由 owner 显式接受 |
| `Follow-up` | 当前可安全交付，但值得独立优化、重构或补强 | 必须有 owner、范围和 revisit 条件 |
| `Nit` | 纯风格、表达或局部偏好 | 不阻塞；formatter / lint 或 no-action |

`P0 / P1 / P2` 是待决策问题优先级，不是 finding class。不要用 `High / Medium / Low` 建立另一套项目内严重度；必须兼容旧外部系统时，在 adapter 边界映射。

## Evidence Axes

- `Verified: yes` 只用于命令、测试、运行结果或明确 artifact 已直接验证的结论；只读代码推导写 `Verified: no`。
- `Confidence: high | medium | low` 表示静态推断可信度，与 `Verified` 独立。
- 没有文件位置、行为路径或可观察证据的问题进入 `Open Questions`，不能包装成 finding。
- 普通未验证项进入 `Verification Gaps`。若高风险契约在交付前必须有该证据，gap 可以标为 `Blocker`，但必须写清缺什么、为什么阻断和怎样验证。

## Finding Fields

每个 finding 必须包含：

- `Class: Blocker | Required | Follow-up | Nit`
- `Verified: yes | no`
- `Confidence: high | medium | low`
- `Evidence`: `file:line`、观察到的行为路径和必要 evidence source
- `Impact`: 具体行为、兼容、数据、安全、验证或维护影响
- `Recommendation`: 最小修复或验证动作
- `Disposition`: `fix-current`、`owner-accepted`、`backlog:<path-or-id>`、`no-action` 或 `pending-owner`

`Follow-up` 不能只写“以后优化”。首次 review 尚未决定去向时可以写 `pending-owner`，但 gate 必须保持 `blocked` 或 `changes-required`。

## Risk Gate

| Result | Condition |
|--------|-----------|
| `blocked` | 存在未解决 `Blocker`，包括阻断性交付证据缺口 |
| `changes-required` | 无 `Blocker`，但仍有未修复且未被 owner 接受的 `Required`，或任一剩余项尚无合法 disposition |
| `acceptable-residual-risk` | `Blocker` 已清零，`Required` 已关闭或显式接受，剩余项 disposition 合法，且当前变更未降低代码健康 |

Review 报告必须把 `Findings`、`Open Questions`、`Verification Gaps`、实际 `Verified` 证据和 `Risk Gate` 分开。没有具体 finding 时写 `No concrete findings`，仍需报告 verification gaps 和 gate。
