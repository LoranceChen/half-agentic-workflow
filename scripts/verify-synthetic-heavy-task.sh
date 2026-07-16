#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP_DIR="$(mktemp -d)"
TASK_ID="synthetic-heavy"
TASK_DIR="${TMP_DIR}/tasks/${TASK_ID}"

cleanup() {
  rm -rf "${TMP_DIR}"
}
trap cleanup EXIT

fail() {
  echo "Synthetic task check failed: $*" >&2
  exit 1
}

first_unchecked() {
  grep -m1 -E '^- \[ \]' "${TASK_DIR}/plan.md"
}

mkdir -p "${TMP_DIR}/tasks" "${TMP_DIR}/docs" "${TMP_DIR}/backlog"
cp -R "${ROOT_DIR}/tasks/_template-complex" "${TASK_DIR}"

first_unchecked | grep -q 'P01 phase gate' || fail "P01 must be the initial review stop"

controlled_id="20260716-142500-a1b2c3d4"
controlled_file="${TASK_DIR}/records/${controlled_id}-handoff.md"
printf '%s\n' \
  '---' \
  'schema_version: 2' \
  'kind: workflow-handoff' \
  "handoff_id: \"${controlled_id}\"" \
  'requested_mode: auto' \
  'mode: controlled' \
  'mode_source: model_inference' \
  'mode_reason: "Synthetic planned transition."' \
  "task: tasks/${TASK_ID}" \
  'active_item_id: "P01"' \
  'active_item_text: "P01 phase gate: confirm requirement, approach, owner boundary, and acceptance."' \
  'created_at: "2026-07-16T14:25:00+08:00"' \
  'consistency: verified' \
  'resume_policy: continue' \
  '---' \
  '# Handoff' \
  '' \
  '## Stop Context' \
  '- Reason: Synthetic planned transfer.' \
  '- Last safe point: Before P01 review.' \
  '- Current goal / active item: P01.' \
  '' \
  '## Current State' \
  '- Completed: Initial task creation.' \
  '- Partial or in-flight: None.' \
  '- Assumptions, conclusions, and unknowns: None.' \
  '' \
  '## Workspace And External State' \
  '- Changed files / dirty scope: Task workspace only.' \
  '- Running local commands, processes, or sessions: None.' \
  '- External jobs, deployments, or data operations: None.' \
  '' \
  '## Verification' \
  '- Verified: Plan and pointer alignment.' \
  '- Unverified risk: Implementation has not started.' \
  '' \
  '## Recovery Entry' \
  '- Next action: Continue P01.' \
  '- Read first: plan.md and this record.' \
  '- Do not touch: None.' > "${controlled_file}"
sed -i.bak "/^- \[ \] P01 phase gate/a\\  - Latest handoff: [${controlled_id}](records/${controlled_id}-handoff.md)" "${TASK_DIR}/plan.md" && rm -f "${TASK_DIR}/plan.md.bak"
grep -A1 '^- \[ \] P01 phase gate' "${TASK_DIR}/plan.md" | grep -q "${controlled_id}" || fail "current item misses controlled pointer"

emergency_id="20260716-142501-d4c3b2a1"
emergency_file="${TASK_DIR}/records/${emergency_id}-handoff.md"
printf '%s\n' \
  '---' \
  'schema_version: 2' \
  'kind: workflow-handoff' \
  "handoff_id: \"${emergency_id}\"" \
  'requested_mode: controlled' \
  'mode: emergency' \
  'mode_source: safety_fallback' \
  'mode_reason: "Controlled alignment became unsafe because process state changed."' \
  "task: tasks/${TASK_ID}" \
  'active_item_id: "P01"' \
  'active_item_text: "P01 phase gate: confirm requirement, approach, owner boundary, and acceptance."' \
  'created_at: "2026-07-16T14:25:01+08:00"' \
  'consistency: best-effort' \
  'resume_policy: stabilize-first' \
  '---' \
  '# Handoff' \
  '' \
  '## Stop Context' \
  '- Reason: Synthetic safety fallback.' \
  '- Last safe point: Unknown after process-state change.' \
  '- Current goal / active item: P01.' \
  '' \
  '## Current State' \
  '- Completed: Initial task creation.' \
  '- Partial or in-flight: Process state requires stabilization.' \
  '- Assumptions, conclusions, and unknowns: Local process state is unknown.' \
  '' \
  '## Workspace And External State' \
  '- Changed files / dirty scope: Task workspace only.' \
  '- Running local commands, processes, or sessions: Unknown.' \
  '- External jobs, deployments, or data operations: None known.' \
  '' \
  '## Verification' \
  '- Verified: Record was persisted.' \
  '- Unverified risk: Local process state.' \
  '' \
  '## Recovery Entry' \
  '- Next action: Stabilize before P01.' \
  '- Read first: plan.md and this record.' \
  '- Do not touch: Original work until stabilization.' > "${emergency_file}"
sed -i.bak "s/${controlled_id}/${emergency_id}/g" "${TASK_DIR}/plan.md" && rm -f "${TASK_DIR}/plan.md.bak"
[[ -f "${controlled_file}" ]] || fail "older immutable handoff was lost"
grep -A1 '^- \[ \] P01 phase gate' "${TASK_DIR}/plan.md" | grep -q "${emergency_id}" || fail "latest pointer was not replaced"
grep -q 'mode_source: safety_fallback' "${emergency_file}" || fail "emergency fallback source is missing"
grep -q 'resume_policy: stabilize-first' "${emergency_file}" || fail "emergency resume policy is missing"
grep -q '^## Recovery Entry$' "${controlled_file}" || fail "controlled record body is incomplete"
grep -q '^## Recovery Entry$' "${emergency_file}" || fail "emergency record body is incomplete"
python3 "${ROOT_DIR}/scripts/validate-handoff-record.py" "${controlled_file}" \
  --task "tasks/${TASK_ID}" --active-item-id P01
python3 "${ROOT_DIR}/scripts/validate-handoff-record.py" "${emergency_file}" \
  --task "tasks/${TASK_ID}" --active-item-id P01
if grep -q "${controlled_id}" "${TASK_DIR}/plan.md"; then
  fail "stale handoff pointer survived replacement"
fi

invalid_schema="${TMP_DIR}/${controlled_id}-handoff.md"
cp "${controlled_file}" "${invalid_schema}"
sed -i.bak 's/schema_version: 2/schema_version: 3/' "${invalid_schema}" && rm -f "${invalid_schema}.bak"
if python3 "${ROOT_DIR}/scripts/validate-handoff-record.py" "${invalid_schema}" >/dev/null 2>&1; then
  fail "unknown handoff schema was accepted"
fi

invalid_tuple="${TMP_DIR}/${emergency_id}-handoff.md"
cp "${emergency_file}" "${invalid_tuple}"
sed -i.bak 's/consistency: best-effort/consistency: verified/' "${invalid_tuple}" && rm -f "${invalid_tuple}.bak"
if python3 "${ROOT_DIR}/scripts/validate-handoff-record.py" "${invalid_tuple}" >/dev/null 2>&1; then
  fail "inconsistent handoff mode tuple was accepted"
fi

if python3 "${ROOT_DIR}/scripts/validate-handoff-record.py" "${emergency_file}" \
  --task "tasks/${TASK_ID}" --active-item-id W99 >/dev/null 2>&1; then
  fail "mismatched handoff pointer was accepted"
fi

for phase_file in "${TASK_DIR}"/phases/*.md; do
  sed -i.bak -E 's/^- \[ \]/- [x]/' "${phase_file}" && rm -f "${phase_file}.bak"
  if grep -q -E '^- \[ \]' "${phase_file}"; then
    fail "phase-local acceptance remains unresolved: ${phase_file}"
  fi
done

printf '%s\n' \
  '# Docs Sync' \
  '' \
  '| Candidate | Source | Destination | Evidence | Decision |' \
  '|-----------|--------|-------------|----------|----------|' \
  '| Synthetic stable fact | P01 | docs/synthetic-promotion.md | review | promote |' > "${TASK_DIR}/docs-sync.md"
printf '%s\n' \
  '# Task Backlog' \
  '' \
  '| Item | Source | Reason | Reopen Condition | Destination |' \
  '|------|--------|--------|------------------|-------------|' \
  '| Synthetic follow-up | P01 | Non-blocking | Owner becomes available | project backlog |' > "${TASK_DIR}/backlog.md"

cp "${TASK_DIR}/docs-sync.md" "${TMP_DIR}/docs/synthetic-promotion.md"
cp "${TASK_DIR}/backlog.md" "${TMP_DIR}/backlog/synthetic-follow-up.md"
[[ -f "${TMP_DIR}/docs/synthetic-promotion.md" ]] || fail "docs-sync candidate was not promoted"
[[ -f "${TMP_DIR}/backlog/synthetic-follow-up.md" ]] || fail "task backlog was not promoted"

sed -i.bak -E 's/^- \[ \]/- [x]/' "${TASK_DIR}/plan.md" && rm -f "${TASK_DIR}/plan.md.bak"
if grep -q -E '^- \[ \]' "${TASK_DIR}/plan.md"; then
  fail "synthetic task plan still has unchecked items"
fi

mkdir -p "${TMP_DIR}/tasks/archive/completed"
mv "${TASK_DIR}" "${TMP_DIR}/tasks/archive/completed/${TASK_ID}"
[[ ! -d "${TMP_DIR}/tasks/${TASK_ID}" ]] || fail "closed task remains active"
[[ -d "${TMP_DIR}/tasks/archive/completed/${TASK_ID}" ]] || fail "closed task was not archived"
[[ ! -f "${TMP_DIR}/tasks/archive/completed/${TASK_ID}/handoff.md" ]] || fail "task-root handoff was created"

echo "Synthetic Heavy task lifecycle is consistent."
