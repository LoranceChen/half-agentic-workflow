# 04 Case Playbook

本文列常见使用场景。每个 case 都可以在真实项目中演示，也可以在 demo 工程中模拟。

## Case 1：需求分析

### 适用

- 需求 / 领域 owner 给出模糊目标。
- 调用方、实现方或数据 owner 边界未定。
- 验收标准不清楚。

### 输入

```text
目标：
背景：
已知规则：
不做范围：
验收：
待确认：
```

### Agent 任务

- 整理目标、范围、非目标。
- 拆 P0 / P1 / P2 待确认问题。
- 输出方案选项和风险。
- 必要时创建 `tasks/{task-id}/plan.md`。

### 验收

- 是否能让 owner 判断“能不能开工”。
- 是否明确哪些问题不确认不能做。
- 是否有验收口径。

## Case 2：Bugfix

### 适用

- 有明确现象、日志、trace 或 failing test。
- 需要定位 root cause。
- 需要补修复和验证。

### 输入

```text
现象：
环境：
时间窗：
用户 / 账号 / trace：
日志片段：
期望：
不允许触碰：
验证方式：
```

### Agent 任务

1. 先复现或确认 failing test。
2. 拆时间线。
3. 找 source of truth。
4. 区分前置症状和直接根因。
5. 做最小修复。
6. 运行最小验证。
7. 写 bugfix note。

### 输出结构

```markdown
Symptom
Root Cause
Wrong Path
Fix
Verification
Residual Risk
```

反复修复时不要按 attempt 或文件数自动升级重构。先按共同 owner、invariant、source of truth 或 design assumption 聚类，区分独立 defect path 与重复报告，再形成 upper-layer assessment、recommendation 和风险处置。

## Case 3：Code Review

### 适用

- Agent 或人完成一个 diff 后。
- 涉及共享逻辑、状态、配置、协议、测试。

### 输入

```text
Review 范围：
不看范围：
相关任务：
已运行验证：
```

### Agent 任务

- 只读 diff。
- 找真实行为风险。
- 区分 verified / unverified。
- 输出 findings、open questions、verification gaps。
- same-cluster finding 跨 actual fix boundary 时，聚合 convergence evidence 并检查上一层 owner / contract。

### 输出

```markdown
Findings
Open Questions
Verification Gaps
Risk Gate
```

Review 交付口径以 `.agents/standards/02-task-levels-and-gates.md` 为准：未解决 Blocker 为 0、代码健康未降低、剩余项 disposition 合法。Finding 统一使用 `.agents/standards/07-code-review.md` 的 `Blocker / Required / Follow-up / Nit`；`P0 / P1 / P2` 只表示待决策问题优先级。

## Case 3.5：方案评估

### 适用

- 方案不明显，存在多个可行方向。
- 新增 workflow、工具链、架构边界、数据模型或协作模式。
- 当前项目已有做法可能限制思考。

### 输入

```text
决策问题：
当前项目约束：
候选方向：
风险：
验收：
必须由谁拍板：
```

### Agent 任务

1. 读取当前项目约束。
2. 对照社区最佳实践和相关研究。
3. 输出候选方案、反例和失败模式。
4. 比较价值、成本、风险、可逆性和验证方式。
5. 标记 `execute / skip / ask / defer` gate。

### 验收

- 是否跳出了当前项目路径依赖。
- 是否回到了项目 owner、成本、风险和验证方式。
- 是否把 do / do-not 模糊决策交给 owner，而不是让 AI 独断。

## Case 3.6：Owner Route 问题

### 适用

- 你想知道某个规则、协作模式或默认行为到底由哪里控制。
- 仓库里有 `AGENTS.md`、`.agents/workflow.yml`、standards、skills、task plan 等多层文档。
- 需要避免 Agent 一次性读取所有资料，或把分享文档 / 示例误当成控制点。

### 示例问题

```text
half-agentic 哪里控制的？
```

推荐使用 `.agents/playbooks/context-efficient-workflow.md` 里的 Owner Route Question prompt。

### Agent 任务

1. 先读 `AGENTS.md` 和 `.agents/workflow.yml`，只确认路由和 source of truth。
2. 再读最窄正文 owner，例如 `.agents/standards/02-task-levels-and-gates.md`。
3. 必要时读 `tasks/README.md` 或当前 `tasks/{task-id}/plan.md`，确认是否有 task / phase / Wxx 局部覆盖。
4. 输出“入口路由 -> 机器可读规则 -> 正文 owner -> 局部 override”的控制链。
5. 明确哪些文件只是解释材料，例如分享稿、demo 文档或历史 task phase。

### 期望输出示例

```markdown
控制链：
- AGENTS.md：入口路由，指向 workflow 和任务分级 owner。
- .agents/workflow.yml：机器可读路由，声明 task 路径、恢复顺序和 handoff 契约。
- .agents/standards/02-task-levels-and-gates.md：正文 owner，定义 half-agentic 默认协作方式。
- tasks/README.md：说明 plan、handoff、phase / Wxx 和 Rxx 的恢复及局部上下文关系。
- tasks/{task-id}/plan.md：如果没有 full-agentic override，则继承稳定默认。

不是控制点：
- 分享稿或 case 文档只解释这个机制，不决定项目行为。
```

### 验收

- 是否先从入口和 manifest 找 owner，而不是全文搜索后拼答案。
- 是否区分控制点、路由点、局部覆盖和解释材料。
- 是否能说明“没有局部 override 时继承哪个默认”。
- 是否用最少必要上下文回答问题。

## Case 4：长任务交接与恢复

### 适用

- 任务将跨会话、跨天或换 Agent 继续。
- 当前上下文已变长，继续依赖聊天记录会丢失关键事实。
- 有在途本地操作、未验证修改，或外部状态需要先稳定。

### 输入

```text
任务路径：tasks/<task-id>
交接原因：
模式：auto / controlled / emergency
当前风险或在途状态：
```

### Agent 任务

1. 停止开始新的原任务动作。
2. 读取 `plan.md` 的第一未完成项和已有 handoff pointer。
3. 根据风险选择 `controlled / verified / continue` 或 `emergency / best-effort / stabilize-first`。
4. 校验首个未完成项和现有 pointer，在 `records/` create-only 创建不可变 schema-v2 record，并把 `Latest handoff` 链接挂到当前项。
5. pointer 有并发变化时 fail closed；无法持久化时输出完整降级摘要并标记 `not persisted`。
6. 只报告可观察事实、已验证和未知项；成功后停止当前执行，不把 record 当成第二份进度表。

### 验收

- 新会话能从明确 task 路径、第一未完成项和最新 record 恢复。
- emergency record 明确说明未知和在途状态，不伪造“已验证”。
- recover 会校验 schema、task、active item、mode source 和 mode tuple，不扫描 `records/` 猜最新状态。
- handoff 没有触发 commit、rollback、deploy、数据操作或外部清理。

## Case 5：测试补充

### 适用

- 有明确风险路径。
- bugfix 需要回归。
- 重构需要防止行为变更。

### 输入

```text
目标类 / 模块：
风险路径：
已有测试：
期望覆盖：
运行命令：
```

### Agent 任务

- 先读目标代码和已有测试。
- 选择最小测试层级。
- 补测试，不重写无关测试。
- 运行目标测试。

### 验收

- 测试失败时能证明原问题。
- 修复后测试通过。
- 不引入过多脆弱 mock。

## Case 6：文档沉淀 / Skill 提取

### 适用

- 同类问题重复出现。
- 一次任务形成了可复用排查路径。
- 多人都需要使用同一流程。

### 输入

```text
重复问题：
触发条件：
这次有效步骤：
不适用范围：
验证方式：
```

### Agent 任务

- 判断是否值得沉淀。
- 选择 owner：rule、skill、docs、backlog。
- 写最小可用 skill 或模板。
- 不把一次性路径写成全局规则。

### 验收

- 下次同类任务能少解释上下文。
- skill 有触发条件、步骤、输出和不做什么。
- 不包含项目敏感数据。

## 现场演示建议

优先用 demo 工程演示：

```text
red test -> bugfix prompt -> green test -> review prompt -> skill extraction
```

真实项目 case 用来解释“为什么 demo 这样设计”，不要现场直接改真实业务代码。
