#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
AGENTS_SKILLS="${ROOT_DIR}/.agents/skills"
CLAUDE_SKILLS="${ROOT_DIR}/.claude/skills"
status=0

check_mirror() {
  local source_file="$1"
  local target_root="$2"
  local skill_name
  local target_file

  skill_name="$(basename "$(dirname "${source_file}")")"
  target_file="${target_root}/${skill_name}/SKILL.md"

  if [[ ! -f "${target_file}" ]]; then
    echo "Missing mirror: ${target_file#"${ROOT_DIR}/"}" >&2
    status=1
    return
  fi

  if ! cmp -s "${source_file}" "${target_file}"; then
    echo "Mirror differs: ${skill_name}/SKILL.md" >&2
    status=1
  fi
}

# Check SKILL.md mirrors in both directions
while IFS= read -r source_file; do
  check_mirror "${source_file}" "${CLAUDE_SKILLS}"
done < <(find "${AGENTS_SKILLS}" -mindepth 2 -maxdepth 2 -name SKILL.md -print | sort)

while IFS= read -r source_file; do
  check_mirror "${source_file}" "${AGENTS_SKILLS}"
done < <(find "${CLAUDE_SKILLS}" -mindepth 2 -maxdepth 2 -name SKILL.md -print | sort)

# Check auxiliary files (non-SKILL.md files in skill directories)
while IFS= read -r source_file; do
  relative="${source_file#"${AGENTS_SKILLS}/"}"
  target_file="${CLAUDE_SKILLS}/${relative}"

  if [[ ! -f "${target_file}" ]]; then
    echo "Missing mirror: ${target_file#"${ROOT_DIR}/"}" >&2
    status=1
    continue
  fi

  if ! cmp -s "${source_file}" "${target_file}"; then
    echo "Mirror differs: ${relative}" >&2
    status=1
  fi
done < <(find "${AGENTS_SKILLS}" -type f ! -name SKILL.md -print | sort)

if (( status != 0 )); then
  exit "${status}"
fi

echo "Skill mirrors are consistent."
