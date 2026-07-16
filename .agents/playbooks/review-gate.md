# Prompt: Review Gate

当标准 02 已选择显式 Review gate 或用户明确要求 Review 时，请只读 review，不修改文件。低风险实现只做模型隐式自审，不为流程完整性机械调用本 prompt。

Finding class、证据语义和 Risk Gate 必须遵循 `.agents/standards/07-code-review.md`；完整执行流程见 `.agents/skills/code-review/SKILL.md`。本 playbook 只提供轻量 prompt adapter，不另建 review policy。

Review 范围：

```text
<diff / files / commit range>
```

必须检查：

- 改动是否越界。
- 行为是否满足需求。
- 是否影响协议、存储、配置、状态生命周期或兼容。
- 是否有异步、并发、回调、timer、registry 风险。
- 是否有最小有意义验证。
- 文档和实现是否一致。
- 哪些结论已经验证，哪些只是静态推断。

输出格式：

```markdown
Findings
- Class: Blocker | Required | Follow-up | Nit
  Verified: yes | no
  Confidence: high | medium | low
  Evidence:
  Impact:
  Recommendation:
  Disposition: fix-current | owner-accepted | backlog:<path-or-id> | no-action | pending-owner

Open Questions
- Question: ...
  Owner: ...
  Decision Priority: P0 | P1 | P2 | not-ranked

Verification Gaps
- Class: Blocker | Required | Follow-up
  Missing Evidence: ...
  Why It Matters: ...
  Suggested Check: ...

Risk Gate
- Result: blocked | changes-required | acceptable-residual-risk
- Unresolved Blockers: ...
- Required Disposition: ...
- Code Health: improved | not-degraded | degraded
```

没有问题时写：

```markdown
No concrete findings.
```
