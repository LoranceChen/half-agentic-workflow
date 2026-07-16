# Handoff And Recovery

Handoff is an explicit control boundary that persists volatile transition
context when work pauses for a new context, another Agent, another day, or an
unsafe in-flight state. It does not replace `plan.md` or create a second task
status. The first unchecked plan item remains the global next action.

## Command Shape

```text
workflow handoff tasks/{task-id} [reason]
workflow handoff tasks/{task-id} --controlled [reason]
workflow handoff tasks/{task-id} --emergency [reason]
```

The task path is required. An omitted flag requests `auto`; persist only the
resolved `controlled` or `emergency` mode. `--controlled` and `--emergency` are
mutually exclusive.

## Mode Selection

1. Explicit `--emergency` selects emergency without asking.
2. Explicit `--controlled` selects controlled unless reaching a verified
   boundary would increase risk; then fall back to emergency with
   `mode_source: safety_fallback`.
3. Clear unflagged emergency intent selects emergency without asking.
4. Otherwise infer from observable intent and execution state: planned transfer
   with known safe state selects controlled; unknown external or in-flight state
   and unsafe continuation selects emergency.
5. Ask one short question only when the distinction is material and waiting is
   safe. Do not start new original-task work while waiting.
6. If asking is impossible or waiting can increase risk, select emergency.

| Dimension | `controlled` | `emergency` |
|-----------|--------------|-------------|
| Stop boundary | Finish only the current safe tool boundary | Stop new work at the next controllable tool boundary |
| Context work | Align plan and owning phase with observable state | Capture minimum local and external-state facts |
| Checks | Low-cost structure and consistency checks | No tests, lint, broad searches, or original-task cleanup |
| Consistency | `verified` | `best-effort` |
| Resume policy | `continue` | `stabilize-first` |

Emergency may be incomplete, but unknown, in-flight, and unverified state must
be explicit.

## Record Contract

Create each record once under:

```text
tasks/{task-id}/records/YYYYMMDD-HHMMSS-xxxxxxxx-handoff.md
```

The eight-character suffix is lowercase hexadecimal collision protection. The
filename stem equals `handoff_id`. Confirm the path is new; on collision choose
another suffix. Never overwrite a record or append rolling status to it.

```yaml
---
schema_version: 2
kind: workflow-handoff
handoff_id: "20260716-142500-a1b2c3d4"
requested_mode: auto
mode: controlled
mode_source: model_inference
mode_reason: "The workspace is aligned and no in-flight external effect is known."
task: tasks/{task-id}
active_item_id: "W05"
active_item_text: "W05 Continue implementation: phases/P02-implementation.md"
created_at: "2026-07-16T14:25:00+08:00"
consistency: verified
resume_policy: continue
---
```

`requested_mode` is `auto`, `controlled`, or `emergency`. Final `mode` is only
`controlled` or `emergency`. `mode_reason` is a short non-empty fact summary.

| `mode_source` | Allowed Request | Final Mode |
|---------------|-----------------|------------|
| `explicit_flag` | `controlled` or `emergency` | Same as request |
| `explicit_intent` | `auto` | `emergency` |
| `model_inference` | `auto` | Either final mode |
| `user_confirmation` | `auto` | Confirmed final mode |
| `safety_fallback` | `auto` or `controlled` | `emergency` |

The only valid mode tuples are:

| Mode | Consistency | Resume Policy |
|------|-------------|---------------|
| `controlled` | `verified` | `continue` |
| `emergency` | `best-effort` | `stabilize-first` |

Use YAML `null` when the active checklist item has no stable identifier. Quote
`active_item_text` exactly. When its Markdown link parentheses could be
interpreted relative to the record, encode them as `\u0028` and `\u0029` in
the YAML source; the parsed value must still equal the checklist text.

## Record Body

```markdown
# Handoff

## Stop Context

- Reason:
- Last safe point:
- Current goal / active item:

## Current State

- Completed:
- Partial or in-flight:
- Assumptions, conclusions, and unknowns:

## Workspace And External State

- Changed files / dirty scope:
- Running local commands, processes, or sessions:
- External jobs, deployments, or data operations:

## Verification

- Verified:
- Unverified risk:

## Recovery Entry

- Next action:
- Read first:
- Do not touch:
```

Keep only recovery decisions and evidence links. Do not paste chat transcripts,
raw logs, full command output, or full diffs.

## Current-Item Pointer

Expose only the newest record under the current first unchecked item:

```markdown
- [ ] W05 Continue implementation: `phases/P02-implementation.md`
  - Latest handoff: [{handoff-id}](records/{handoff-id}-handoff.md)
```

If the same item is handed off again, replace its pointer and retain the older
record. When the item is later checked, its historical pointer stays with it;
recovery ignores it because another item is now first unchecked.

Pointer updates for one task are serialized. Re-read the first unchecked item
and existing pointer before and after creating the record. If another Agent
changed either, fail closed as `not persisted` or restart from current state;
never overwrite another transition.

Do not create task-root `handoff.md`. A legacy standalone file is noncanonical
history and must be explicitly marked as such.

## Controlled Handoff

1. Stop starting new original-task work at the current safe tool boundary.
2. Read the first unchecked plan item, its existing pointer, linked phase, and
   necessary worktree state.
3. Align stable conclusions, actual progress, and next action in the plan or
   owning phase.
4. Create the controlled schema-v2 record and update the current-item pointer.
5. Run low-cost structure and link checks. `verified` means transition context
   matches observable state, not that all implementation or external behavior
   passed verification.
6. Report the task, record, active item, and exact
   `workflow recover tasks/{task-id}` command, then stop this execution.

## Emergency Handoff

1. Stop new work at the next controllable tool boundary. Do not finish the
   original step for neatness.
2. Capture only safe, low-cost facts such as worktree status, target diff
   summary, in-flight local work, and last known external state.
3. Do not automatically roll back, commit, deploy, cancel remote work, terminate
   data operations, or clean external systems.
4. Create the emergency schema-v2 record and update the pointer when possible.
5. Report unknown state, persistence result, and exact recover command, then
   stop this execution.

If the active task has no unchecked item, controlled mode adds the smallest
closeout item and emergency mode adds the smallest stabilization item before
attaching the pointer. Do not create an orphan record that recovery cannot find.

If record or pointer persistence fails, provide the complete short handoff in
the final response and label it `not persisted`. Do not claim repository-based
recovery is ready.

## Recovery

1. Read `AGENTS.md`, `.agents/workflow.yml`, and
   `.agents/rules/development-guide.md`.
2. Require an explicit `tasks/{task-id}` and select the first unchecked item in
   `plan.md`.
3. Read its `Latest handoff` before linked phase or evidence context.
4. Validate schema, task, active item, decision-source relation, and mode tuple.
   Accept complete schema-v1 history and schema v2; reject unknown or internally
   inconsistent records. Schema v1 is validated against its original complete
   field and mode-tuple contract and is not required to invent v2 decision
   fields. On any validation failure, remain paused, report the corrupt record,
   and do not continue the selected item. Do not scan `records/` to guess a
   replacement.
5. For `continue`, perform a worktree sanity check and continue the selected
   item.
6. For `stabilize-first`, reconcile worktree ownership, local processes,
   external-state knowledge, and plan alignment before implementation resumes.
7. Write new facts to current owners; never rewrite the immutable handoff.

Stabilization only determines whether the workspace is safe and the selected
item is still real. If it cannot establish that, remain paused and request the
necessary owner decision.

## Suggested Triggers

The explicit command is the stable protocol. An Agent may also recommend a
handoff when context risk is rising, the conversation crosses requirement,
implementation, remote verification, review, or several modules, work will move
to another Agent or day, or a new high-cost Phase is about to begin.

Clear immediate-stop, loss-of-control, or emergency intent enters emergency
mode even without the flag. Limited proactive detection must never weaken the
explicit `--controlled` and `--emergency` contract.

## Safety And Termination

Handoff authorizes only the specified task-local record and plan pointer. It
does not authorize commit, history rewrite, rollback, deploy, CI/CD, data
operations, or external cleanup. It does not check the current item, close the
task, or create a separate paused status.

Preserve existing dirty changes. Distinguish current-Agent changes from user or
other-Agent changes in the record and during stabilization; never revert,
overwrite, or claim ownership of unrelated work as part of handoff recovery.

A successful explicit handoff terminates the current execution. After reporting
it, do not continue the original task in the same run.
