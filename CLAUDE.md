# CLAUDE.md

@AGENTS.md

## Claude Code

- Use `.claude/skills/` as the Claude mirror of `.agents/skills/`; keep `SKILL.md` files byte-identical.
- For `workflow <step> ...` or `/workflow <step> ...`, route through
  `.agents/skills/workflow/SKILL.md`; an empty invocation returns its command
  menu.
- Keep command output concise and summarize large logs instead of pasting them into task docs.
- For review-only work, do not modify files.
- Handoff, remote, destructive, production, and data operations follow the owners named in `AGENTS.md`.
