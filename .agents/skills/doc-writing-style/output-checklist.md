# Documentation Output Checklist

Use this before writing, then run the CLI gate after writing.

## Content

- [ ] The canonical owner and non-owner boundaries are clear.
- [ ] Complexity determines whether human-review and execution views share one
  file or use separate task-local artifacts.
- [ ] The conclusion, scope, non-goals, owner decisions, and P0/P1/P2 questions
  are visible.
- [ ] The execution view has evidence owners, next action, verification,
  unverified risk, and recovery boundaries.
- [ ] Relevant technical-rubric dimensions are covered without assuming a
  particular stack.
- [ ] Diagrams have one primary view and do not mix unrelated layers.
- [ ] Stable facts, task progress, evidence, and backlog have separate owners.
- [ ] No raw logs, full diffs, personal settings, credentials, private paths, or
  volatile code details were copied into stable docs.

## CLI Gate

- [ ] Only current-task Markdown files are in the command arguments.
- [ ] `markdownlint-cli2 --no-globs -- <files>` passed.
- [ ] `lychee -- <files>` passed with the repository configuration.
- [ ] Any unavailable command or unresolved failure is reported as unverified.
