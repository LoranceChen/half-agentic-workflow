# Requirement Analysis Trigger

This rule decides when a request needs requirement clarification before
implementation. Task shape is owned by `tasks/README.md`; grading and gates are
owned by `.agents/standards/02-task-levels-and-gates.md`.

## Trigger

Enter requirement analysis when the request asks for feasibility, impact,
architecture, scope, or acceptance analysis, or when multiple product meanings
would lead to different implementations.

Small and bounded Medium discussions may stay in the conversation. Heavy work,
or work that needs recovery or review evidence, uses an explicit
`tasks/{task-id}` workspace.

## Route

1. Read `.agents/workflow.yml` and the narrow stable owners for the affected
   area.
2. Record the goal, boundary, non-goals, acceptance, and unresolved owner
   decisions in `plan.md`.
3. Keep short requirement context in `plan.md`; add `phases/Pxx-topic.md` only
   when the context becomes noisy.
4. Use a standalone `requirement.md` only when human review needs an artifact
   independent from the execution plan.
5. Put acceptance-critical work on the plan. Put only non-blocking work in a
   task or project backlog.

Do not recover current work by scanning archive or legacy directories, and do
not promote unverified requirement conclusions into stable `docs/`.
