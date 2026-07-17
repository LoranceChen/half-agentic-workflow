# Prompt: Bugfix Evidence Chain

Canonical owner: `.agents/skills/bugfix-evidence-chain/SKILL.md`

请按 bugfix 证据链处理这个问题。

先读：

- `AGENTS.md`
- 当前任务文档或 bug 报告
- 相关日志 / 测试 / 源码

执行步骤：

1. 说明现象和影响范围。
2. 尝试复现，或运行现有 failing test。
3. 建立时间线。
4. 找 source of truth。
5. 区分前置症状和直接根因。
6. 做最小修复。
7. 运行最小验证。
8. 更新 bugfix note。

输出要求：

```markdown
Symptom
Evidence
Timeline
Root Cause
Wrong Path
Fix
Verification
Residual Risk
Plan Impact
```

约束：

- 不要大范围重构。
- 不要删除测试。
- 不要把未验证推断写成确定事实。
- 如果需要越过范围，先停止并说明原因。

问题材料：

```text
<paste logs, failing test, or report here>
```

---

Handle this bug using the bugfix evidence chain.

Read first:

- `AGENTS.md`
- Current task docs or bug report
- Relevant logs / tests / source code

Steps:

1. Describe the symptom and impact scope.
2. Attempt to reproduce, or run the existing failing test.
3. Build a timeline.
4. Identify the source of truth.
5. Separate preceding symptoms from the direct root cause.
6. Make the smallest fix.
7. Run the smallest verification.
8. Update the bugfix note.

Output requirements:

```markdown
Symptom
Evidence
Timeline
Root Cause
Wrong Path
Fix
Verification
Residual Risk
Plan Impact
```

Constraints:

- Do not do broad refactoring.
- Do not delete tests.
- Do not write unverified inferences as established facts.
- If you need to go beyond scope, stop first and explain why.

Bug material:

```text
<paste logs, failing test, or report here>
```
