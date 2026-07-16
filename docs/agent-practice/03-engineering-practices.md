# 03 Engineering Practices

## 推荐目录结构

```text
your-project/
├── AGENTS.md
├── CLAUDE.md
├── .agents/
│   ├── README.md
│   ├── adapters/
│   ├── playbooks/
│   ├── workflow.yml
│   ├── rules/
│   │   ├── development-guide.md
│   │   ├── requirements-analysis.md
│   │   ├── todolist-before-coding.md
│   │   ├── update-docs-after-development.md
│   │   ├── skills-maintenance.md
│   │   └── doc-writing-conventions.md
│   ├── standards/
│   │   ├── 01-development-loop.md
│   │   ├── 02-task-levels-and-gates.md
│   │   ├── 03-handoff-and-recovery.md
│   │   ├── 04-multi-agent-collaboration.md
│   │   ├── 07-code-review.md
│   │   ├── 08-complex-architecture-change.md
│   │   ├── 12-document-system-governance.md
│   │   └── 13-concept-and-owner-review.md
│   └── skills/
│       ├── README.md
│       ├── workflow/
│       ├── ai-dev-workflow/
│       ├── requirement-planning/
│       ├── design-doc/
│       ├── solution-evaluation/
│       ├── context-efficient-workflow/
│       ├── doc-writing-style/
│       ├── doc-structure-governance/
│       ├── agent-orchestration/
│       ├── bugfix-evidence-chain/
│       │   └── SKILL.md
│       ├── implementation-review/
│       │   └── SKILL.md
│       ├── code-review/
│       │   └── SKILL.md
│       ├── branch-merge-evaluation/
│       ├── markdown-quality-tools/
│       └── skill-maintenance/
│           └── SKILL.md
├── tasks/
│   ├── README.md
│   ├── _template/
│   ├── _template-complex/
│   └── archive/
├── docs/
│   ├── README.md
│   ├── agent-practice/
│   ├── architecture/
│   ├── business-architecture/
│   ├── modules/
│   ├── ops/
│   ├── internals/
│   ├── sharing/
│   └── legacy/
└── backlog/
    ├── README.md
    ├── 00-index.md
    ├── modules/
    └── items/
```

## 每层职责

| 路径 | 负责 | 不负责 |
|------|------|--------|
| `AGENTS.md` | 所有 Agent 进入项目时先读的总入口 | 长篇规范和单次任务进度 |
| `.agents/adapters/` | 工具专属轻量适配 | 复制通用规则正文 |
| `.agents/playbooks/` | 尚未升级为 skill 的流程片段和提示词样板 | 长期项目规则 |
| `.agents/workflow.yml` | 机器可读的路由、任务分级、恢复规则 | 详细解释和业务知识 |
| `.agents/rules/` | 总是适用的规则和阶段触发器 | 一次性经验和长流程正文 |
| `.agents/standards/` | 稳定流程和 gate 语义 | 当前任务进度 |
| `.agents/skills/` | 某类任务的可复用 workflow | 具体任务进度 |
| `tasks/{task-id}/plan.md` | 当前任务目标、方案、第一未完成项 | 大段日志和稳定模块文档 |
| `tasks/{task-id}/phases/` | 复杂阶段上下文、局部设计、验证 notes | 全局进度 |
| `tasks/{task-id}/requirements/` | 只有独立生命周期的 `Rxx` 子需求 | 父 task 的全局进度 |
| `tasks/{task-id}/evidence/` | 验证证据摘要 | 原始大日志 |
| `tasks/{task-id}/records/` | handoff、review、决策等不可变 trace | 滚动任务状态 |
| `docs/` | 稳定知识、模块说明、架构文档 | 当前执行进度 |
| `backlog/` | 延期但仍有效、可重新打开的事项 | 历史任务全文和无 owner 想法 |

## 任务分级

| 等级 | 适合做法 |
|------|----------|
| Small | 直接做，最终说明验证或未验证原因 |
| Medium | 简短计划，必要时创建 task workspace |
| Heavy | 必须有 `tasks/{task-id}/plan.md`，按需拆 phase / evidence / records |

升级信号：

- 协议、存储、配置、状态生命周期。
- 并发、异步、回滚、发布。
- 跨模块、跨团队、长任务。
- 需要多 Agent 或独立 review。

## 固定恢复骨架

复杂任务建议固定使用：

```text
tasks/{task-id}/plan.md
  -> first unchecked checklist item
  -> Latest handoff when present
  -> linked phase context when needed
```

规则：

- `plan.md` 是唯一恢复入口。
- 第一未完成 checklist 是下一步。
- 当前项的 `Latest handoff` 比 phase context 先读；record 只保存 transition context，不接管进度。
- phase 只提供上下文，不抢全局进度。
- 原始大日志不要贴进 hot docs，写摘要和证据路径。

## 渐进式 Workflow：固定骨架，动态下一步

渐进式开发不是把完整需求预先切成固定阶段后机械执行。Phase 是一次可完整 review 的默认人工停点，`Wxx` 是 Phase 内执行动作；实现、验证和 review 得到的新事实，可以改变后续计划：

```text
当前 Phase
  -> Wxx 实现与验证 -> Phase Review
       |
       +-- 单点问题：留在当前 Wxx 修复
       +-- 重复问题：插入需求 / 设计 / owner / harness 重评估
       +-- 下一步过大：继续拆分更小 Phase
  -> plan.md 更新第一未完成项
```

这套结构解决三个问题：

- 长任务始终有固定恢复入口，不依赖聊天记忆。
- 每轮只展开当前阶段的必要上下文，降低 Agent 注意力成本。
- 相同 finding、失败或补丁反复出现时，可以回到前置问题并动态重排下一步，而不是沿错误方向把原计划做完。

`plan.md` 负责全局目标和当前顺序，phase 负责局部上下文；review finding 可以留在当前步骤、插入新阶段、触发上游重评估，或进入 backlog。机器可读规则以 `.agents/workflow.yml` 为准。

## Owner Route Prompt

当问题是“某个机制由哪里控制”时，先按 owner 路由问，不要让 Agent 直接全仓库搜索。canonical 执行规则由 `.agents/skills/context-efficient-workflow/SKILL.md` 拥有；下面只保留一个教程示例：

```text
请按渐进式披露方式回答：<机制/规则/行为> 由哪里控制？
先读 AGENTS.md 和 .agents/workflow.yml，再读最窄 owner。
输出控制链，并区分控制点、路由点、局部 override 和解释材料。
```

这个 prompt 的价值是把上下文披露顺序固定下来：入口短、owner 清、必要时再展开 task / phase / skill。典型示例是询问 `half-agentic` 控制点：`AGENTS.md` 只是入口，`.agents/workflow.yml` 是机器可读规则，`.agents/standards/02-task-levels-and-gates.md` 是正文 owner，task / phase / Wxx 只记录局部覆盖。

## 动态风险门禁

不是所有任务都要走完整流程，但相关风险需要明确结果：

| 结果 | 含义 |
|------|------|
| `execute` | 本轮必须执行 |
| `skip` | 不适用或收益低 |
| `ask` | 需要 owner 决策 |
| `defer` | 不阻塞当前任务，但要有 backlog 或 revisit 条件 |

常见 gate：

- design review
- implementation review
- independent review
- automated tests
- remote / production verification
- docs / skill promotion
- backlog promotion

### Half-Agentic 协作

真实项目默认不是全自动，也不是人逐步遥控。推荐模式是：

```text
人控目标 / 边界 / owner 决策
  -> Agent 按 plan 自主执行
  -> 系统验证和 review 收口
  -> 新事实回写 plan / docs / skills / backlog
```

规则：

- 目标、owner、风险接受度、上线或成本决策由人负责。
- 已拍板的可执行步骤交给 Agent 自主推进。
- 模棱两可的 do / do-not 问题默认进入 `ask` gate。
- review 目标不是 finding 清零，而是未解决 Blocker 清零、当前变更不降低代码健康，并给剩余项明确 disposition。

### 方案评估扩展视野

方案评估时不要只让 Agent 困在当前项目上下文里。先让它结合社区最佳实践和相关研究扩展候选方案、反例和失败模式，再回到项目 owner、成本、风险和验证方式收敛。

```text
current project constraints
  -> community best practices
  -> related papers / domain research
  -> options and failure modes
  -> owner decision and verification gate
```

## Skill 编写原则

一个 skill 只解决一类问题。

好的 skill 包含：

- 触发条件。
- 必须先读什么。
- 步骤。
- 输出格式。
- 不做什么。
- 验证方式。

不要把一次性经验写成全局 skill。只有重复出现、跨人复用、能降低上下文成本时才沉淀。

## Review Gate

模型会对所有实现做隐式自审；只有命中风险或用户明确要求时，才建立可见的 implementation review。独立 reviewer 是更窄的第二视角 gate，不是每次实现后的默认动作：

```text
只读当前 diff，不修改文件。
优先找行为风险、兼容风险、验证缺口和文档不一致。
每个 finding 必须给证据路径、影响和建议。
```

Review 输出建议：

```markdown
Findings
- Class: Blocker | Required | Follow-up | Nit
  Verified:
  Confidence:
  Evidence:
  Impact:
  Recommendation:
  Disposition:

Open Questions
- `<question, owner, default assumption>`

Verification Gaps
- `<gap, why it matters, suggested check>`

Risk Gate
- Result: blocked | changes-required | acceptable-residual-risk
```

四档 class、证据轴和 gate 条件由 `.agents/standards/07-code-review.md` 统一维护。`P0 / P1 / P2` 只用于待决策问题优先级。

同一 cluster 的 finding 跨 actual fix boundary 重复出现时，要区分 defect breadth 和 review convergence，并上移至少一个抽象层检查共同 owner、invariant、source of truth 或 design assumption。最终 clean review 证明当前 scope 收敛，但不会抹掉此前架构信号；处置不是按次数自动触发。

## 证据规则

| 结论类型 | 写法 |
|----------|------|
| 命令 / 文件确认 | 可以写成确定事实 |
| 只读代码推断 | 标明静态推断 |
| 用户描述 | 标明来源 |
| 未运行测试 | 只能写建议运行，不能写已通过 |
| 外部系统未确认 | 写 open question 或 verification gap |

## 推荐最小落地

如果团队刚开始，不要一次性搭太复杂。最小版本：

1. `AGENTS.md`
2. `.agents/workflow.yml`
3. `.agents/rules/development-guide.md`
4. `.agents/standards/01-development-loop.md`
5. `.agents/standards/02-task-levels-and-gates.md`
6. `.agents/standards/03-handoff-and-recovery.md`
7. `.agents/standards/07-code-review.md`
8. `.agents/standards/12-document-system-governance.md`
9. `tasks/_template/plan.md`
10. 核心 skills：`workflow`、`ai-dev-workflow`、`requirement-planning`、`design-doc`、`context-efficient-workflow`、`implementation-review`、`code-review`、`doc-structure-governance`
11. 按真实需要保留的其他 skills 和 playbooks，不把所有成熟项目能力强塞进新项目

## Demo Flow

```text
模糊需求
  -> .agents/skills/workflow
  -> .agents/skills/ai-dev-workflow
  -> .agents/skills/requirement-planning
  -> .agents/skills/design-doc
  -> .agents/skills/solution-evaluation（方案不明显时）
  -> tasks/_template 或 tasks/_template-complex
  -> .agents/skills/context-efficient-workflow
  -> .agents/skills/bugfix-evidence-chain
  -> .agents/skills/implementation-review（显式 gate）
  -> .agents/skills/agent-orchestration（独立视角获选时）
  -> .agents/skills/doc-structure-governance
  -> .agents/skills/skill-maintenance
```

这个链路展示的是项目如何把输入、恢复、修复、复核和沉淀串成可复用工程流程。

## Task Templates

项目保留两个同级模板，避免在 `_template/` 里再套一层复杂模板。

```text
tasks/
├── _template/
│   ├── plan.md
│   ├── phases/.gitkeep
│   ├── evidence/.gitkeep
│   ├── records/.gitkeep
│   └── bugfix/README.md
└── _template-complex/
    ├── plan.md
    ├── design.md
    ├── phases/
    ├── evidence/
    ├── records/
    └── bugfix/
```

规则：

- `_template/` 是最小可恢复形态，适合 Medium 或边界清楚的任务。
- `_template-complex/` 是长任务 / 高风险任务形态，适合 phase gates、design review、evidence、records、task-local bugfix trace。
- `requirements/`、`docs-sync.md` 和 `backlog.md` 在实际出现独立 lifecycle、稳定候选或延期事项时再创建，不作为空模板噪声预生成。
- 两个模板的恢复入口都是 `plan.md` 第一未完成 checklist。
- phase 负责上下文、设计和本地验收，不拥有全局进度；`Rxx` 只在需要独立闭环时创建。
- handoff 记录挂在当前项的 `Latest handoff`，不创建 task-root `handoff.md`。
