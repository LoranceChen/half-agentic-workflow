# Prompt: Requirement To Plan

Canonical owner: `.agents/skills/requirement-planning/SKILL.md`

请先不要写代码。

目标：把下面需求整理成可执行、可恢复、可 review 的任务计划。

必须输出：

- 目标
- 背景
- 范围内
- 范围外
- 验收标准
- P0 / P1 / P2 待确认问题
- 推荐任务等级：Small / Medium / Heavy
- 预期文件范围
- 最小验证方式
- 是否需要 task workspace

如果需要 task workspace，请创建：

- `tasks/<task-id>/plan.md`
- 必要时创建 `tasks/<task-id>/phases/P01-context.md`

约束：

- 不要修改业务代码。
- 不要把未确认的产品判断写成事实。
- 不要扫描无关历史目录。

需求如下：

```text
<paste requirement here>
```

---

Do not write code yet.

Goal: turn the requirement below into an executable, recoverable, reviewable task plan.

Required output:

- Goal
- Background
- In scope
- Out of scope
- Acceptance criteria
- P0 / P1 / P2 open questions
- Recommended task level: Small / Medium / Heavy
- Expected file scope
- Minimum verification method
- Whether a task workspace is needed

If a task workspace is needed, create:

- `tasks/<task-id>/plan.md`
- If necessary, create `tasks/<task-id>/phases/P01-context.md`

Constraints:

- Do not modify business code.
- Do not write unconfirmed product decisions as facts.
- Do not scan unrelated historical directories.

Requirement:

```text
<paste requirement here>
```
