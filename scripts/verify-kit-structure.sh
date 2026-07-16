#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

fail() {
  echo "Structure check failed: $*" >&2
  exit 1
}

command -v python3 >/dev/null 2>&1 || fail "python3 is required"

verification_requirements="${ROOT_DIR}/scripts/requirements-verification.txt"
[[ -f "${verification_requirements}" ]] || fail "verification requirements are missing"
grep -Eq '^PyYAML==[0-9]+\.[0-9]+\.[0-9]+$' "${verification_requirements}" || fail "verification requirements must pin PyYAML"

python3 - "${ROOT_DIR}" <<'PY'
import pathlib
import re
import sys

try:
    import yaml
except ImportError as exc:
    raise SystemExit(
        "Structure check failed: install scripts/requirements-verification.txt with "
        "python3 -m pip install --requirement scripts/requirements-verification.txt"
    ) from exc

root = pathlib.Path(sys.argv[1]).resolve()
workflow_path = root / ".agents/workflow.yml"
with workflow_path.open(encoding="utf-8") as stream:
    workflow = yaml.safe_load(stream)

required_steps = {
    "classify",
    "recover",
    "handoff",
    "new",
    "new-complex",
    "requirement",
    "design",
    "plan",
    "phase",
    "subreq",
    "implement",
    "review",
    "verify",
    "merge-review",
    "promote",
    "backlog",
    "lint",
    "closeout",
}
missing_steps = sorted(required_steps - set(workflow.get("steps", {})))
if missing_steps:
    raise SystemExit(f"Structure check failed: workflow steps missing: {missing_steps}")

contract = workflow.get("task_contract", {})
if workflow.get("version") != 4:
    raise SystemExit("Structure check failed: workflow must use v4")
if contract.get("required_plan_sections") != ["Requirement", "Approach", "Plan"]:
    raise SystemExit("Structure check failed: unexpected required plan sections")
if contract.get("handoff_schema_version") != 2:
    raise SystemExit("Structure check failed: handoff schema must be v2")
if contract.get("recovery_context_order") != ["latest_handoff", "linked_phase"]:
    raise SystemExit("Structure check failed: handoff must be read before phase context")

for step, spec in workflow["steps"].items():
    owner = spec.get("owner", "")
    if "{task_id}" in owner:
        continue
    owner_path = root / owner
    if not owner_path.exists():
        raise SystemExit(
            f"Structure check failed: workflow owner for {step} does not exist: {owner}"
        )

for skill_path in sorted((root / ".agents/skills").glob("*/SKILL.md")):
    skill_text = skill_path.read_text(encoding="utf-8")
    if not skill_text.startswith("---\n"):
        raise SystemExit(
            f"Structure check failed: skill frontmatter missing: {skill_path.relative_to(root)}"
        )
    try:
        frontmatter = yaml.safe_load(skill_text.split("---", 2)[1])
    except yaml.YAMLError as exc:
        raise SystemExit(
            f"Structure check failed: invalid skill frontmatter: {skill_path.relative_to(root)}"
        ) from exc
    expected_name = skill_path.parent.name
    if frontmatter.get("name") != expected_name or not frontmatter.get("description"):
        raise SystemExit(
            "Structure check failed: skill name or description mismatch: "
            f"{skill_path.relative_to(root)}"
        )

link_pattern = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
errors = []
for markdown in root.rglob("*.md"):
    text = markdown.read_text(encoding="utf-8")
    for raw_target in link_pattern.findall(text):
        target = raw_target.strip().strip("<>").split("#", 1)[0]
        if not target or "://" in target or target.startswith("mailto:") or "{" in target:
            continue
        resolved = (root / target.lstrip("/")) if target.startswith("/") else (markdown.parent / target)
        if not resolved.resolve().exists():
            errors.append(f"{markdown.relative_to(root)} -> {raw_target}")

if errors:
    raise SystemExit("Structure check failed: broken Markdown links:\n" + "\n".join(errors))

forbidden_file = root / "scripts" / "forbidden-names.txt"
if not forbidden_file.exists():
    raise SystemExit("Structure check failed: scripts/forbidden-names.txt is missing")
forbidden_terms = [
    line.strip()
    for line in forbidden_file.read_text(encoding="utf-8").splitlines()
    if line.strip() and not line.startswith("#")
]
forbidden = re.compile("|".join(re.escape(t) for t in forbidden_terms), re.IGNORECASE)
for candidate in root.rglob("*"):
    if not candidate.is_file():
        continue
    if candidate == root / "scripts/verify-kit-structure.sh":
        continue
    if candidate == forbidden_file:
        continue
    if candidate.suffix not in {".md", ".yml", ".toml", ".mjs"} and candidate.name != ".gitignore":
        continue
    if forbidden.search(candidate.read_text(encoding="utf-8")):
        raise SystemExit(
            "Structure check failed: source-project or personal integration content "
            f"leaked into {candidate.relative_to(root)}"
        )
PY

"${ROOT_DIR}/scripts/verify-skill-mirrors.sh"

workflow="${ROOT_DIR}/.agents/workflow.yml"
tasks_readme="${ROOT_DIR}/tasks/README.md"
minimal_plan="${ROOT_DIR}/tasks/_template/plan.md"
complex_plan="${ROOT_DIR}/tasks/_template-complex/plan.md"
gate_standard="${ROOT_DIR}/.agents/standards/02-task-levels-and-gates.md"
handoff_standard="${ROOT_DIR}/.agents/standards/03-handoff-and-recovery.md"
review_standard="${ROOT_DIR}/.agents/standards/07-code-review.md"
architecture_standard="${ROOT_DIR}/.agents/standards/08-complex-architecture-change.md"
workflow_skill="${ROOT_DIR}/.agents/skills/workflow/SKILL.md"

for required in \
  "${ROOT_DIR}/.agents/standards/01-development-loop.md" \
  "${ROOT_DIR}/.agents/standards/04-multi-agent-collaboration.md" \
  "${ROOT_DIR}/.agents/standards/08-complex-architecture-change.md" \
  "${ROOT_DIR}/.agents/rules/requirements-analysis.md" \
  "${ROOT_DIR}/.agents/rules/todolist-before-coding.md" \
  "${ROOT_DIR}/.agents/rules/update-docs-after-development.md" \
  "${ROOT_DIR}/.agents/rules/skills-maintenance.md" \
  "${ROOT_DIR}/.agents/rules/doc-writing-conventions.md" \
  "${ROOT_DIR}/.agents/skills/doc-writing-style/human-review-doc.md" \
  "${ROOT_DIR}/.agents/skills/doc-writing-style/execution-doc.md" \
  "${ROOT_DIR}/.agents/skills/doc-writing-style/technical-rubric.md" \
  "${ROOT_DIR}/.agents/skills/doc-writing-style/output-checklist.md" \
  "${ROOT_DIR}/.agents/skills/implementation-review/references/high-risk-checklist.md" \
  "${ROOT_DIR}/docs/modules/_template/README.md" \
  "${ROOT_DIR}/docs/modules/_template/api.md" \
  "${ROOT_DIR}/docs/modules/_template/data-model.md" \
  "${ROOT_DIR}/docs/modules/_template/lifecycle.md" \
  "${ROOT_DIR}/docs/modules/_template/verification.md" \
  "${ROOT_DIR}/scripts/validate-handoff-record.py" \
  "${ROOT_DIR}/tasks/archive/README.md" \
  "${ROOT_DIR}/.gitignore" \
  "${ROOT_DIR}/.codex/README.md" \
  "${ROOT_DIR}/.markdownlint-cli2.yaml" \
  "${ROOT_DIR}/lychee.toml"; do
  [[ -f "${required}" ]] || fail "required portable owner is missing: ${required#"${ROOT_DIR}/"}"
done

[[ ! -e "${ROOT_DIR}/.gitginore" ]] || fail "misspelled .gitginore must not exist"
[[ ! -f "${ROOT_DIR}/.codex/config.toml" ]] || fail "active Codex config is not portable"
[[ ! -f "${ROOT_DIR}/.codex/langfuse-stop-hook.mjs" ]] || fail "telemetry hook is not portable"

grep -q "safety_fallback" "${handoff_standard}" || fail "handoff misses controlled-to-emergency fallback"
grep -q "not persisted" "${handoff_standard}" || fail "handoff misses persistence failure contract"
grep -q "Pointer updates for one task are serialized" "${handoff_standard}" || fail "handoff misses concurrent pointer protection"
grep -q "successful explicit handoff terminates" "${handoff_standard}" || fail "handoff misses execution termination semantics"
grep -q "schema-v1 history and schema v2" "${handoff_standard}" || fail "handoff misses recovery schema compatibility"

grep -q "## Bugfix Similarity And Review Convergence" "${gate_standard}" || fail "task-level standard misses bugfix convergence principles"
grep -q "Model self-review" "${gate_standard}" || fail "task-level standard misses implicit self-review"
grep -q "Full-agentic execution requires explicit authorization" "${gate_standard}" || fail "task-level standard misses full-agentic boundary"
grep -q "## Gate Decision Matrix" "${gate_standard}" || fail "task-level standard misses gate matrix"
grep -q "## Convergence Evidence" "${review_standard}" || fail "review standard misses convergence evidence"
grep -q "## Recommended Phase Pattern" "${architecture_standard}" || fail "complex-change standard misses progressive phases"
grep -q "## Validation Matrix" "${architecture_standard}" || fail "complex-change standard misses validation matrix"
grep -q "## Review Non-Convergence" "${architecture_standard}" || fail "complex-change standard misses review convergence route"
grep -q "## Stop And Rollback Conditions" "${architecture_standard}" || fail "complex-change standard misses rollback contract"

grep -q "workflow design" "${workflow_skill}" || fail "workflow menu misses design"
grep -q "workflow phase" "${workflow_skill}" || fail "workflow menu misses phase"
grep -q "workflow subreq" "${workflow_skill}" || fail "workflow menu misses subreq"
grep -q "workflow lint" "${workflow_skill}" || fail "workflow menu misses lint"

grep -q "## Status And Root Hygiene" "${tasks_readme}" || fail "tasks README misses status contract"
grep -q "Phase Or Sub-Requirement" "${tasks_readme}" || fail "tasks README misses Rxx decision contract"
grep -q "Latest handoff" "${tasks_readme}" || fail "tasks README misses handoff recovery order"
grep -q "fully checked plan must not remain" "${tasks_readme}" || fail "tasks README misses active-root closeout rule"

grep -q '^## Requirement$' "${minimal_plan}" || fail "minimal plan misses Requirement"
grep -q '^## Approach$' "${minimal_plan}" || fail "minimal plan misses Approach"
grep -q '^## Plan$' "${minimal_plan}" || fail "minimal plan misses Plan"
grep -q '^- \[ \] P01 ' "${complex_plan}" || fail "complex plan must begin with a Phase review gate"
grep -q '^- \[ \] W03 ' "${complex_plan}" || fail "complex plan misses dynamic gate assessment"
if grep -q 'model self-review.*skip' "${complex_plan}"; then
  fail "complex template creates a ceremonial self-review gate"
fi

[[ ! -f "${ROOT_DIR}/tasks/_template/docs-sync.md" ]] || fail "minimal template must create docs-sync on demand"
[[ ! -f "${ROOT_DIR}/tasks/_template/backlog.md" ]] || fail "minimal template must create backlog on demand"
[[ ! -e "${ROOT_DIR}/tasks/_template/requirements/.gitkeep" ]] || fail "minimal template must create Rxx only on demand"
[[ ! -f "${ROOT_DIR}/tasks/_template-complex/docs-sync.md" ]] || fail "complex template must create docs-sync on demand"
[[ ! -f "${ROOT_DIR}/tasks/_template-complex/backlog.md" ]] || fail "complex template must create backlog on demand"
[[ ! -e "${ROOT_DIR}/tasks/_template-complex/requirements/.gitkeep" ]] || fail "complex template must create Rxx only on demand"
[[ ! -d "${ROOT_DIR}/tasks/_template-complex/archive" ]] || fail "task-local archive directory is not allowed"

"${ROOT_DIR}/scripts/verify-synthetic-heavy-task.sh"

echo "Kit structure is consistent."
