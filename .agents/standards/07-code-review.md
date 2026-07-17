# Code Review Contract

This document is the canonical owner of review finding classes, evidence semantics, and the delivery gate. `.agents/standards/02-task-levels-and-gates.md` owns delivery policy; `.agents/workflow.yml` encodes machine rules; review skills and playbooks implement this contract.

Review starts from the diff but must trace real behavior to the point where lifecycle, state ownership, initialization, registration, dependencies, failure, and cleanup semantics can be judged. Findings sharing an owner, invariant, source of truth, or design assumption must not be treated as unrelated leaf issues.

## Convergence Evidence

When same-cluster findings cross multiple actual fix boundaries, Review must also record:

- actual fix boundaries and scope-comparable post-fix review windows;
- deduplicated independent defect paths;
- shared lifecycle owner, invariant, source of truth, API contract, or design assumption;
- the owner and adjacent entry paths checked one abstraction level above;
- current correctness, recommendation, residual risk, and decision state.

A final clean Review proves current scope convergence but does not erase an earlier upper-layer design signal. Review count alone never mandates a refactor, `Rxx`, backlog, or pause; disposition is decided by the task-level standard and the current collaboration mode.

## Finding Classes

| Class | Meaning | Current Disposition |
|-------|---------|---------------------|
| `Blocker` | Breaks a critical invariant, or creates unacceptable production, data, security, compatibility, concurrency, lifecycle, or resource risk | Close and verify before proceeding |
| `Required` | Clearly affects correctness, maintainability, or verification credibility, but does not reach immediate blocking risk | Fix in current scope by default; exception accepted explicitly by owner |
| `Follow-up` | Safe to deliver now, but worth independent optimization, refactor, or hardening | Must have owner, scope, and revisit condition |
| `Nit` | Pure style, expression, or local preference | Non-blocking; formatter / lint or no-action |

`P0 / P1 / P2` is decision-question priority, not finding class. Do not establish a separate in-project severity with `High / Medium / Low`; map at adapter boundaries only when an external system requires it.

## Evidence Axes

- `Verified: yes` is used only when a command, test, runtime result, or concrete artifact directly confirms the conclusion; static code inference is `Verified: no`.
- `Confidence: high | medium | low` represents static inference confidence, independent of `Verified`.
- Issues without file location, behavior path, or observable evidence go into `Open Questions` and must not be framed as findings.
- Ordinary unverified items go into `Verification Gaps`. If a high-risk contract must have that evidence before delivery, the gap can be marked `Blocker`, but must state what is missing, why it blocks, and how to verify.

## Finding Fields

Every finding must include:

- `Class: Blocker | Required | Follow-up | Nit`
- `Verified: yes | no`
- `Confidence: high | medium | low`
- `Evidence`: `file:line`, observed behavior path, and necessary evidence source
- `Impact`: specific behavior, compatibility, data, security, verification, or maintenance impact
- `Recommendation`: minimum fix or verification action
- `Disposition`: `fix-current`, `owner-accepted`, `backlog:<path-or-id>`, `no-action`, or `pending-owner`

`Follow-up` must not be only "optimize later". When a first review has not yet decided disposition, `pending-owner` is acceptable, but the gate must remain `blocked` or `changes-required`.

## Risk Gate

| Result | Condition |
|--------|-----------|
| `blocked` | Unresolved `Blocker` exists, including blocking delivery evidence gap |
| `changes-required` | No `Blocker`, but unaddressed and unaccepted `Required` remains, or any remaining item lacks a valid disposition |
| `acceptable-residual-risk` | `Blocker` count is zero, `Required` items are closed or explicitly accepted, remaining dispositions are valid, and the current change does not degrade code health |

Review output must separate `Findings`, `Open Questions`, `Verification Gaps`, actual `Verified` evidence, and `Risk Gate`. When there are no concrete findings, write `No concrete findings` and still report verification gaps and the gate.

---

# 代码审查契约（中文）

本文是 Review finding 分类、证据语义和输出 gate 的 canonical owner。`.agents/standards/02-task-levels-and-gates.md` 负责是否可继续交付的政策，`.agents/workflow.yml` 只编码机器规则，review skills 和 playbooks 只实现本契约。

Review 从 diff 出发，但必须沿真实行为追到足以判断 lifecycle、state owner、初始化、注册、依赖、失败和清理语义的位置。同一 owner、invariant、source of truth 或 design assumption 下的 finding 不应被当成互不相关的叶子问题。

## 收敛证据

当 same-cluster finding 跨越多个 actual fix boundary 时，Review 还要记录：

- actual fix boundary 与 scope 可比的 post-fix review window；
- 去重后的独立 defect path；
- 共享 lifecycle owner、invariant、source of truth、API contract 或 design assumption；
- 上移一个抽象层后检查过的 owner 和相邻入口；
- 当前 correctness、recommendation、residual risk 与 decision state。

最终 clean Review 可以证明当前 scope 收敛，但不会抹掉此前暴露的 upper-layer design signal。Review 次数本身不自动决定 refactor、`Rxx`、backlog 或暂停；处置由 task-level standard 与当前 collaboration mode 决定。

## Finding 分类

| Class | 含义 | 当前处置 |
|-------|------|----------|
| `Blocker` | 破坏关键不变量，或形成不可接受的生产、数据、安全、兼容、并发、生命周期或资源风险 | 关闭并验证后再推进 |
| `Required` | 明确影响正确性、可维护性或验证可信度，但未达到立即阻断级风险 | 原则上当前修复；例外由 owner 显式接受 |
| `Follow-up` | 当前可安全交付，但值得独立优化、重构或补强 | 必须有 owner、范围和 revisit 条件 |
| `Nit` | 纯风格、表达或局部偏好 | 不阻塞；formatter / lint 或 no-action |

`P0 / P1 / P2` 是待决策问题优先级，不是 finding class。不要用 `High / Medium / Low` 建立另一套项目内严重度；必须兼容旧外部系统时，在 adapter 边界映射。

## 证据轴

- `Verified: yes` 只用于命令、测试、运行结果或明确 artifact 已直接验证的结论；只读代码推导写 `Verified: no`。
- `Confidence: high | medium | low` 表示静态推断可信度，与 `Verified` 独立。
- 没有文件位置、行为路径或可观察证据的问题进入 `Open Questions`，不能包装成 finding。
- 普通未验证项进入 `Verification Gaps`。若高风险契约在交付前必须有该证据，gap 可以标为 `Blocker`，但必须写清缺什么、为什么阻断和怎样验证。

## Finding 字段

每个 finding 必须包含：

- `Class: Blocker | Required | Follow-up | Nit`
- `Verified: yes | no`
- `Confidence: high | medium | low`
- `Evidence`: `file:line`、观察到的行为路径和必要 evidence source
- `Impact`: 具体行为、兼容、数据、安全、验证或维护影响
- `Recommendation`: 最小修复或验证动作
- `Disposition`: `fix-current`、`owner-accepted`、`backlog:<path-or-id>`、`no-action` 或 `pending-owner`

`Follow-up` 不能只写"以后优化"。首次 review 尚未决定去向时可以写 `pending-owner`，但 gate 必须保持 `blocked` 或 `changes-required`。

## Risk Gate

| Result | Condition |
|--------|-----------|
| `blocked` | 存在未解决 `Blocker`，包括阻断性交付证据缺口 |
| `changes-required` | 无 `Blocker`，但仍有未修复且未被 owner 接受的 `Required`，或任一剩余项尚无合法 disposition |
| `acceptable-residual-risk` | `Blocker` 已清零，`Required` 已关闭或显式接受，剩余项 disposition 合法，且当前变更未降低代码健康 |

Review 报告必须把 `Findings`、`Open Questions`、`Verification Gaps`、实际 `Verified` 证据和 `Risk Gate` 分开。没有具体 finding 时写 `No concrete findings`，仍需报告 verification gaps 和 gate。
