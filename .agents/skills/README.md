# Skills

Each skill is a focused, reusable task workflow with a stable trigger and `SKILL.md` entry point. This README routes; it does not duplicate the procedures.

| Skill | Use When | Entry |
|-------|----------|-------|
| `workflow` | Starting, grading, recovering, handing off, or closing a non-trivial task | `workflow/SKILL.md` |
| `ai-dev-workflow` | Classifying the current stage and routing to the next narrow owner | `ai-dev-workflow/SKILL.md` |
| `requirement-planning` | A request needs scope, owner, acceptance, gates, or a recoverable plan | `requirement-planning/SKILL.md` |
| `design-doc` | A task needs a current design review snapshot and execution context | `design-doc/SKILL.md` |
| `solution-evaluation` | A design is non-obvious or needs option and failure-mode comparison | `solution-evaluation/SKILL.md` |
| `context-efficient-workflow` | Input is vague or context, logs, diff, or documents are costly | `context-efficient-workflow/SKILL.md` |
| `doc-writing-style` | Writing or reviewing engineering documentation | `doc-writing-style/SKILL.md` |
| `doc-structure-governance` | Owner boundaries, documentation structure, or a reference kit drift | `doc-structure-governance/SKILL.md` |
| `agent-orchestration` | A task needs explicit multi-agent ownership or a reviewer-only perspective | `agent-orchestration/SKILL.md` |
| `bugfix-evidence-chain` | A bug needs evidence, root-cause movement, and a verification trace | `bugfix-evidence-chain/SKILL.md` |
| `implementation-review` | A selected explicit implementation review needs a visible result | `implementation-review/SKILL.md` |
| `code-review` | Reviewing a diff, commit range, or implemented task without editing it | `code-review/SKILL.md` |
| `branch-merge-evaluation` | A branch or commit range needs merge value and risk evaluation | `branch-merge-evaluation/SKILL.md` |
| `markdown-quality-tools` | Markdown lint or link tooling is missing or needs verification | `markdown-quality-tools/SKILL.md` |
| `skill-maintenance` | A repeated workflow may need skill promotion or consolidation | `skill-maintenance/SKILL.md` |

Keep an item as a playbook until repeated use proves a stable trigger, bounded steps, and a clear owner. When a skill changes, update its Claude mirror and run `scripts/verify-skill-mirrors.sh`.
