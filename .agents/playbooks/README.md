# Playbooks

本目录放可复制的流程片段和一次性提示词样板。它们比 `rules/` 更具体，比 `skills/` 更轻量。

## 当前 Playbooks

| Playbook | 用途 | 稳定后去向 |
|----------|------|------------|
| `requirement-to-plan.md` | 模糊需求转目标、范围、计划和待确认问题 | `.agents/skills/requirement-planning/SKILL.md` |
| `solution-evaluation.md` | 已提升 skill 的薄 prompt adapter | `.agents/skills/solution-evaluation/SKILL.md` |
| `context-efficient-workflow.md` | 已提升 skill 的薄 prompt adapter | `.agents/skills/context-efficient-workflow/SKILL.md` |
| `bugfix-evidence-chain.md` | bugfix 需要证据链、最小修复和验证 | `.agents/skills/bugfix-evidence-chain/SKILL.md` |
| `review-gate.md` | 实现后只读 review | `.agents/skills/code-review/SKILL.md` |
| `skill-extraction.md` | 判断一次经验是否值得沉淀 | `.agents/skills/skill-maintenance/SKILL.md` |

## 规则

- playbook 可以直接复制到对话使用。
- 重复使用、触发条件稳定、输出格式稳定后，提升为 skill。
- 已提升的 playbook 只保留一句调用提示和 canonical skill 链接，不再维护规则、步骤或输出格式。
- 不把项目长期规则写在 playbook；长期规则属于 `rules/` 或 `standards/`。

## Demo Flow

```text
requirement-to-plan
  -> solution-evaluation
  -> context-efficient-workflow
  -> workflow / requirement-planning skill
  -> bugfix-evidence-chain skill
  -> code-review skill
  -> skill-maintenance skill
```
