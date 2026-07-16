---
name: doc-writing-style
description: Use when writing or reviewing requirement, design, implementation, or stable module documentation so human-review and engineering-execution views stay clear.
argument-hint: "<doc path or documentation task>"
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(command -v *), Bash(markdownlint-cli2 *), Bash(lychee *)
---

# Doc Writing Style

Use this skill to write engineering documents that are useful to both humans and future agents.

Read `.agents/skills/doc-writing-style/human-review-doc.md` and
`.agents/skills/doc-writing-style/execution-doc.md` for non-trivial technical
documentation. Read `.agents/skills/doc-writing-style/technical-rubric.md` when
the change affects data, storage, public contracts, dependencies, lifecycle,
concurrency, deployment, security, or rollback. Apply
`.agents/skills/doc-writing-style/output-checklist.md` before delivery.

## Principles

| Principle | Meaning |
|-----------|---------|
| Docs are engineering maps | Explain owner, intent, data flow, lifecycle, decisions, validation, and recovery entry |
| Docs are not code mirrors | Do not copy volatile branches, local variables, or line-level implementation details |
| Human review and execution context differ | Human docs decide "can we do this"; execution docs preserve "how to continue safely" |
| Split by complexity | Keep simple work in one doc; split phases, design, evidence, or records only when they pay for themselves |
| Current facts first | Mark old conclusions as historical and keep current owners easy to find |

## Human-Review View

Use when product, tech leads, reviewers, or stakeholders need to decide scope and risk.

Include:

- one-sentence conclusion;
- scope and out-of-scope;
- owner boundaries;
- option comparison;
- risk and cost;
- P0 / P1 / P2 open questions;
- recommended next step.

## Engineering-Execution View

Use when engineers or agents need to continue implementation.

Include:

- input docs and code owners;
- implementation steps;
- validation plan;
- rollback or recovery notes;
- current next action;
- unverified risks;
- docs / skill / backlog follow-up.

## Diagrams And Tables

Use diagrams or tables when describing:

- architecture layers;
- runtime flow;
- state lifecycle;
- data ownership;
- storage or cache boundaries;
- module dependencies;
- deployment topology;
- option comparison.

Keep diagrams focused on one main view. Do not flatten unrelated concepts into one giant graph.

## Output Checklist

- Is the source of truth clear?
- Does the document say what it owns and does not own?
- Are current conclusions separated from historical notes?
- Are open questions labeled by priority?
- Are validation and unverified risks explicit?
- Is the next action recoverable without reading the whole chat?

## Markdown Quality Gate

After writing Markdown:

1. List only the Markdown files created or modified by the current task.
2. Check `command -v markdownlint-cli2` and `command -v lychee`. If either is
   missing, use `markdown-quality-tools`; do not silently skip it.
3. From the repository root, run both tools with explicit file arguments so the
   repository configs are loaded:

   ```bash
   markdownlint-cli2 --no-globs -- <changed-files>
   lychee -- <changed-files>
   ```

4. Fix only current-scope failures and rerun. Do not use a broad automatic fix
   that changes unrelated historical docs.
5. Report a tooling, network, or permission failure as an unverified gate.

## Do Not

- Do not duplicate the same stable fact across multiple files.
- Do not paste raw logs or full diffs into docs.
- Do not claim completion or verification without evidence.
- Do not turn every medium note into a heavy multi-file process.
