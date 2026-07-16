# Documentation Writing Conventions

This file owns detailed cross-document writing and diagram conventions. The
always-on development guide only routes here.

## Diagrams

- Use Mermaid for branched flows, multi-participant sequences, state machines,
  deployment topology, and class relationships.
- Use text trees for directory, object, storage-key, and simple hierarchy views.
- Use a short ordered list for a linear flow of four or fewer steps.
- Give each diagram one primary view: layering, deployment, module ownership,
  runtime sequence, data and storage, state lifecycle, or class relationship.
- Keep configuration, flags, registries, and similar constraints as annotations
  or side paths instead of flattening them into the primary view.

## Structure

- Split by responsibility and reader, not by line count alone.
- A document over 300 lines triggers a structure assessment, not an automatic
  split.
- Root indexes route. Stable docs explain owner, boundary, lifecycle, decisions,
  and verification. Task docs preserve current execution and recovery context.
- Keep volatile code branches, local variables, generated fields, and raw logs
  out of stable docs.

## Links And Owners

- Use relative links inside one document set.
- Use repository-root paths when crossing between `tasks/`, `docs/`, `backlog/`,
  and `.agents/` owners or when linking archive evidence.
- Write a fact once in its canonical owner; other files link, provide a bounded
  example, or state a local override.
- Before creating a document, search the relevant stable owner and current task
  paths for an existing home.
