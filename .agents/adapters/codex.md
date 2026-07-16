# Codex Adapter

Codex 使用同一套项目入口：

1. 读 `AGENTS.md`。
2. 读 `.agents/workflow.yml` 和 `.agents/rules/development-guide.md`。
3. 任务匹配时读 `.agents/skills/<name>/SKILL.md`。
4. 尚未稳定成 skill 的流程，可从 `.agents/playbooks/` 复制到对话。

推荐演示顺序：

```text
workflow -> ai-dev-workflow -> requirement / design / implementation owner
         -> selected review and verification gates -> closeout
```

不要为 Codex 维护另一份规则正文。工具差异只写调用方式和注意事项。
