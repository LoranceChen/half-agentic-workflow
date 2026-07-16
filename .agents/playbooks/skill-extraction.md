# Prompt: Skill Extraction

目标：判断这次任务经验是否值得沉淀成 reusable skill，并在值得时写一个最小 skill 草案。

请先回答：

1. 这个经验是否重复出现？
2. 是否跨人 / 跨任务复用？
3. 是否能降低下次上下文成本？
4. 是否能变成明确步骤或检查项？
5. 是否只是一条一次性任务记录？

如果值得沉淀，请创建：

```text
.agents/skills/<skill-name>/SKILL.md
```

Skill 必须包含：

- name
- description
- trigger
- required reads
- steps
- output
- do not
- verification

约束：

- 不要把一次性路径写成全局规则。
- 不要写入敏感日志、用户数据或业务私密信息。
- 不要复制大段任务记录。
- 只保留可复用 workflow。
