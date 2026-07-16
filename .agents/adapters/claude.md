# Claude Code Adapter

Claude Code 使用同一套项目规则：

1. `CLAUDE.md` 导入或指向 `AGENTS.md`。
2. 通用 workflow 仍由 `.agents/workflow.yml` 拥有。
3. 可复用流程维护在 `.agents/skills/`，必要时同步到 `.claude/skills/`。
4. 临时流程片段优先放 `.agents/playbooks/`，不要写进 `CLAUDE.md`。

推荐演示顺序：

```text
workflow -> ai-dev-workflow -> requirement / design / implementation owner
         -> selected review and verification gates -> closeout
```

不要让 `CLAUDE.md` 和 `AGENTS.md` 长期维护两套同义规则。
