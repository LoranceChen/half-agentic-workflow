# 05 Codex / Claude Code Compatibility

团队内部可能同时有人用 Codex 和 Claude Code。建议不要为两类工具维护两套完全不同的规则，而是采用"一个通用源 + 两套轻量适配"的模式。

## 一句话策略

> `AGENTS.md` 做项目通用规则源，`CLAUDE.md` 导入它；稳定流程写成 `SKILL.md`，分别放到 `.agents/skills/` 和 `.claude/skills/`。

## 兼容矩阵

| 能力 | 通用源 | Codex 落地 | Claude Code 落地 |
|------|--------|------------|------------------|
| 项目长期规则 | `AGENTS.md` | Codex 原生读取 `AGENTS.md` | `CLAUDE.md` 中写 `@AGENTS.md` 导入 |
| 工具专属补充 | `AGENTS.md` 下的工具小节，或单独适配文件 | `AGENTS.md` / `.agents/` | `CLAUDE.md` 的 Claude Code 小节 |
| 可复用流程 | `SKILL.md` | `.agents/skills/<name>/SKILL.md` | `.claude/skills/<name>/SKILL.md` |
| 一次性提示词 / 流程片段 | `.agents/playbooks/*.md` | 复制到对话；稳定后转 skill | 可参考内容复制到对话；稳定后转 skill |
| slash / command 体验 | skill 或工具内建命令 | `/skills` 选择 skill，或 `$skill-name` 显式调用 | `/skill-name` 调用 project skill |
| 任务恢复 | `tasks/{task-id}/plan.md` | 先读第一未完成项的 `Latest handoff`，应用 resume policy，再读 phase context | 同左 |
| Review gate | 标准 02 选 gate，标准 07 定 finding；`implementation-review` 执行 | 当前产品支持的 review 入口或项目 skill | 当前产品支持的 review 入口或项目 skill |
| 多 agent / 子任务 | 标准 04 + owned files + verification + result attribution | 获得触发或授权后按需使用 | 获得触发或授权后按需使用 |

## 推荐目录

```text
your-project/
├── AGENTS.md
├── CLAUDE.md
├── .agents/
│   ├── adapters/
│   ├── playbooks/
│   ├── workflow.yml
│   ├── rules/
│   ├── standards/
│   └── skills/
│       ├── workflow/
│       │   └── SKILL.md
│       ├── ai-dev-workflow/
│       │   └── SKILL.md
│       └── implementation-review/
│           └── SKILL.md
├── .claude/
│   └── skills/
│       ├── workflow/
│       │   └── SKILL.md
│       ├── ai-dev-workflow/
│       │   └── SKILL.md
│       └── implementation-review/
│           └── SKILL.md
├── tasks/
└── docs/
```

## `AGENTS.md` 和 `CLAUDE.md`

`AGENTS.md` 放跨工具 bootstrap 和 owner routes：

- 项目简介。
- 必读文件。
- workflow、development loop、task levels、handoff、multi-agent、review 和 doc governance 的最窄 owner。
- 安全规则。
- 验证要求。
- final report 格式。

`CLAUDE.md` 建议保持很薄：

```markdown
# CLAUDE.md

@AGENTS.md

## Claude Code

- Prefer plan mode before broad edits.
- Use project skills under `.claude/skills/` when the task matches.
- Keep tool output concise; summarize large logs instead of pasting them.
```

这样避免 `AGENTS.md` 和 `CLAUDE.md` 长期漂移。受控 handoff、远端、破坏性和数据操作不因工具不同而改变授权边界。

Codex / Claude Code 的工具差异写在 `.agents/adapters/`。通用规则仍回到 `AGENTS.md` 和 `.agents/`。

## Skills 双目录策略

Agent Skills 是跨工具可复用的好载体，但不同工具扫描目录不同：

- Codex repo skill：`.agents/skills/<name>/SKILL.md`
- Claude Code project skill：`.claude/skills/<name>/SKILL.md`

推荐维护方式：

1. 先在 `.agents/skills/` 维护通用版本。
2. 同步复制到 `.claude/skills/`。
3. 运行 `scripts/verify-skill-mirrors.sh`，阻止缺失或内容不一致的镜像进入交付。
4. Skill 正文尽量使用通用语言，不写工具专属命令。
5. 工具专属调用方式写在本文或 README，不写进 skill 主体。
6. `.agents/skills/README.md` 是人工索引；`.claude/skills/README.md` 只说明镜像关系，实际可加载内容以各 `SKILL.md` 为准。

示例：

```text
.agents/skills/<name>/SKILL.md
.claude/skills/<name>/SKILL.md
```

两份内容可以相同。差异只在目录和调用方式。

校验命令：

```bash
./scripts/verify-skill-mirrors.sh
```

## 提示词汇总

会后最常用的一次性提示词建议保留在 `.agents/playbooks/` 中。它们是跨工具复制入口；如果团队重复使用，应提升为 `.agents/skills/`，必要时同步到 `.claude/skills/`。

| Playbook | 适用场景 | 稳定后去向 |
|----------|----------|------------|
| `.agents/playbooks/requirement-to-plan.md` | 模糊需求转目标、范围、计划和待确认问题 | `requirement-planning` skill |
| `.agents/playbooks/solution-evaluation.md` | 方案不明显时扩展外部视野并比较选项 | `solution-evaluation` skill |
| `.agents/playbooks/context-efficient-workflow.md` | 模糊输入、长上下文、大输出场景下控制 context 成本 | `context-efficient-workflow` skill |
| `.agents/playbooks/bugfix-evidence-chain.md` | bugfix 需要证据链、最小修复和验证 | `bugfix-evidence-chain` skill |
| `.agents/playbooks/review-gate.md` | 实现后只读 review | `code-review` skill |
| `.agents/playbooks/skill-extraction.md` | 判断一次经验是否值得沉淀 | `skill-maintenance` skill |

使用建议：

- 初期直接复制 prompt 到对话。
- 团队重复使用后，转成 skill。
- 一次性任务不要急着沉淀成 skill。

## 常见操作对照

| 想做的事 | Codex | Claude Code |
|----------|-------|-------------|
| 初始化项目规则 | `/init` 生成或更新 `AGENTS.md` | `/init` 生成或更新 `CLAUDE.md`，可导入 `AGENTS.md` |
| 使用项目 skill | `/skills` 或 `$skill-name` | `/skill-name` |
| Review 当前工作区 | `/review` 或 prompt | `/review` / `/code-review` 或 prompt |
| 压缩上下文 | `/compact` | `/compact` |
| 查看状态 / 上下文 | `/status` | `/context` / `/doctor` 等工具内命令 |
| 管权限 | `/permissions` | `/permissions` |

不同版本命令可能变化；讲分享时只需要强调"工具内置命令 + 项目 skill + playbook"这三层。

## 官方依据

- Codex: `AGENTS.md`、skills、custom prompts、slash commands 见 OpenAI Codex docs: `https://learn.chatgpt.com/docs/codex`
- Claude Code: `CLAUDE.md`、skills、slash commands、subagents 见 Claude Code docs: `https://code.claude.com/docs/`
