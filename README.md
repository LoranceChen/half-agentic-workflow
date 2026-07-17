# Half-Agentic Workflow

`half-agentic-workflow` is a project-independent repository skeleton for Agent-assisted engineering. It separates workflow control, reusable procedures, current task context, stable project knowledge, and deferred work so a new project can start with a small, recoverable operating model.

It is intentionally not a production policy bundle. Before adopting it, replace placeholders in `AGENTS.md`, set the target project's safety and authorization model, and add only the technical rules its stack requires.

## What It Provides

- A short cross-tool bootstrap for Codex, Claude Code, and similar agents.
- A machine-readable v4 workflow contract with requirement, design, planning,
  Phase, `Rxx`, review, verification, promotion, lint, closeout, and explicit
  handoff routes.
- Progressive task workspaces: plan-only first, then phases, evidence, records, bugfix records, and `Rxx` sub-requirements only when they pay for themselves.
- Clear owner boundaries for rules, standards, skills, stable docs, and backlog.
- Full controlled / emergency handoff semantics, including schema validation,
  pointer concurrency, persistence failure, and `stabilize-first` recovery.
- Claude skill mirrors and scripts that validate the kit as a portable artifact.

It does not provide project-specific code conventions, production credentials, deployment permission, proprietary architecture, private paths, user data, or a substitute for human ownership decisions.

## Alignment Boundary

The kit tracks the source workflow's behavior contracts: manifest steps,
explicit recovery, controlled / emergency handoff, progressive Phase / `Wxx` /
`Rxx` task shape, review and verification gates, stable-knowledge promotion,
backlog deduplication, and closeout status.

It deliberately adapts implementation details: English owner names and plan
headings, stack-neutral rules and module templates, standalone shell checks in
place of the source repository's private harness, and no historical tasks,
business docs, deployment policy, personal Agent settings, or telemetry. A
source feature is omitted only when it is project-specific or its manifest route
is removed in the same change.

## Structure

```text
half-agentic-workflow/
├── AGENTS.md                     # cross-tool bootstrap and owner routes
├── CLAUDE.md                     # thin Claude Code adapter
├── .gitignore                    # generic local/build/credential exclusions
├── .markdownlint-cli2.yaml        # standalone Markdown baseline
├── lychee.toml                    # offline local-link baseline
├── .codex/README.md               # boundary for optional local Codex settings
├── .agents/
│   ├── workflow.yml              # machine-readable v4 workflow contract
│   ├── adapters/                 # tool-specific notes
│   ├── playbooks/                # reusable material before skill promotion
│   ├── rules/                    # always-on and stage-trigger rules
│   ├── standards/                # loop, task, handoff, collaboration, review, and governance contracts
│   └── skills/                   # executable, reusable workflows
├── .claude/skills/               # byte-identical Claude skill mirrors
├── tasks/
│   ├── README.md                 # task shape and recovery contract
│   ├── _template/                # minimum recoverable task
│   ├── _template-complex/        # worked Heavy-task shape
│   └── archive/                  # closed historical snapshots, never a default entry
├── docs/                         # stable architecture, modules, operations, and tutorials
├── backlog/                      # deferred but current work
└── scripts/                      # portable structural checks
```

## Control Model

```text
AGENTS.md
  -> .agents/workflow.yml
      -> task level and narrow owner
          -> tasks/{task-id}/plan.md
              -> first unchecked item
                  -> Latest handoff, if present
                      -> linked phase context, if needed
                          -> scoped work and verification

verified, reusable knowledge -> docs-sync.md -> narrow stable owner
deferred, still-current work -> task backlog.md -> project backlog/
```

`plan.md` is the only top-level progress owner. A handoff record captures transition context, a phase file captures local detail, and a sub-requirement owns only its independent lifecycle; none replaces the parent plan's next action.

## Owner Map

| Need | Read |
|------|------|
| Start safely in an unfamiliar project | `AGENTS.md` |
| Determine the workflow route or recovery order | `.agents/workflow.yml` |
| Understand the human-readable development loop | `.agents/standards/01-development-loop.md` |
| Grade task scope and choose gates | `.agents/standards/02-task-levels-and-gates.md` |
| Pause or resume a long-running task | `.agents/standards/03-handoff-and-recovery.md` |
| Set multi-agent roles and evidence boundaries | `.agents/standards/04-multi-agent-collaboration.md` |
| Produce or consume review findings | `.agents/standards/07-code-review.md` |
| Plan a cross-owner migration or dual-path replacement | `.agents/standards/08-complex-architecture-change.md` |
| Resolve documentation-owner drift | `.agents/standards/12-document-system-governance.md` |
| Check concept overlap or an unclear document responsibility | `.agents/standards/13-concept-and-owner-review.md` |
| Choose a reusable task procedure | `.agents/skills/README.md` |
| Understand task shape, phases, records, and `Rxx` | `tasks/README.md` |
| Find stable knowledge | `docs/README.md` |
| Reopen deferred work | `backlog/00-index.md` |

## Adopt It

1. Copy the kit to the target project root, including hidden directories and `scripts/`.
2. Replace the placeholders in `AGENTS.md`; define allowed local commands, review expectations, remote targets, sensitive-data rules, and explicit authorization requirements.
3. Tailor `.agents/rules/development-guide.md` to the language, framework, test tools, and architectural invariants. Keep it short and route long guidance to a narrow owner.
4. Retain the `workflow.yml` recovery contract unless the target project has a concrete, documented reason to change it. Then align the referenced standards, templates, and structural checks in the same change.
5. Keep only skills with real users in the target project. Each retained
   `SKILL.md` must have a stable trigger, bounded steps, output shape, and clear
   owner boundary. Preserve manifest-referenced skills or change the route in
   the same edit.
6. Create the first real task from `tasks/_template/`; use the complex template only when its additional context is justified.
7. Install the pinned structural-check dependency, then run the verifier after structural changes:

   ```bash
   python3 -m pip install --requirement scripts/requirements-verification.txt
   ./scripts/verify-kit-structure.sh
   ```

   It verifies manifest routes, internal links, Claude mirrors, handoff
   invariants, portability guards, and a synthetic task lifecycle. Then run a
   smoke check with the bundled Markdown and offline link baseline:

   ```bash
   markdownlint-cli2 --no-globs -- README.md AGENTS.md CLAUDE.md
   lychee -- README.md AGENTS.md CLAUDE.md
   ```

   Extend `.markdownlint-cli2.yaml` and `lychee.toml` only for target-project
   requirements. For real documentation changes, pass every changed Markdown
   file explicitly as required by `doc-writing-style`. Use the
   `markdown-quality-tools` skill when either CLI is missing.

## Extraction Readiness

The kit is safe to move into a standalone repository when these conditions hold:

- All paths resolve inside the kit after it is copied to a new repository root.
- No document refers to a source project's business modules, environment names, people, hosts, credentials, or private repository paths.
- Every retained tool integration describes a capability boundary rather than assuming the source project's CLI, sandbox, or CI setup.
- No active personal Agent config, MCP server, telemetry hook, credential, or
  external endpoint is bundled.
- The structure script and the bundled offline Markdown / local-link checks pass in the extracted repository; target projects may extend the baseline for their own documentation policy.

## Read Next

| Goal | Entry |
|------|-------|
| Learn the concepts | `docs/agent-practice/01-agent-basics.md` |
| See common commands and operations | `docs/agent-practice/02-common-commands.md` |
| See workflow and directory practices | `docs/agent-practice/03-engineering-practices.md` |
| Follow common task cases | `docs/agent-practice/04-case-playbook.md` |
| Use Codex and Claude together | `docs/agent-practice/05-codex-claude-compatibility.md` |
| Create or recover a task | `.agents/skills/workflow/SKILL.md` |
| Review structure and document ownership | `.agents/skills/doc-structure-governance/SKILL.md` |
| Verify portability | `scripts/verify-kit-structure.sh` |

## Deliberate Omissions

- Do not copy every rule from a mature source repository into this kit.
- Do not copy source-project language, framework, module, deployment, ignore,
  or personal Agent settings into the portable baseline.
- Do not make archive or historical task records part of normal recovery.
- Do not use a skill or template as an authorization bypass for deploys, data operations, external commands, or secrets.
- Do not maintain the same workflow prose in a README, standard, template, and skill. Keep one canonical owner and make other files route to it.
