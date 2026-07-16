#!/usr/bin/env python3

import argparse
import pathlib
import sys
from typing import Optional, Tuple

import yaml


COMMON_FIELDS = {
    "schema_version",
    "kind",
    "handoff_id",
    "mode",
    "task",
    "active_item_id",
    "active_item_text",
    "created_at",
    "consistency",
    "resume_policy",
}
V2_FIELDS = COMMON_FIELDS | {"requested_mode", "mode_source", "mode_reason"}
MODE_TUPLES = {
    "controlled": ("verified", "continue"),
    "emergency": ("best-effort", "stabilize-first"),
}
SOURCE_RELATIONS = {
    "explicit_flag": {
        ("controlled", "controlled"),
        ("emergency", "emergency"),
    },
    "explicit_intent": {("auto", "emergency")},
    "model_inference": {("auto", "controlled"), ("auto", "emergency")},
    "user_confirmation": {("auto", "controlled"), ("auto", "emergency")},
    "safety_fallback": {("auto", "emergency"), ("controlled", "emergency")},
}
BODY_HEADINGS = {
    "## Stop Context",
    "## Current State",
    "## Workspace And External State",
    "## Verification",
    "## Recovery Entry",
}


def fail(message: str) -> None:
    raise ValueError(message)


def parse_record(path: pathlib.Path) -> Tuple[dict, str, str]:
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---\n"):
        fail("frontmatter is missing")
    marker = text.find("\n---\n", 4)
    if marker < 0:
        fail("frontmatter is not closed")
    metadata = yaml.safe_load(text[4:marker])
    if not isinstance(metadata, dict):
        fail("frontmatter must be a mapping")
    return metadata, text[marker + 5 :], text[4:marker]


def validate(
    path: pathlib.Path,
    task: Optional[str],
    active_item_id: Optional[str],
) -> None:
    metadata, body, raw_metadata = parse_record(path)
    schema = metadata.get("schema_version")
    if type(schema) is not int or schema not in {1, 2}:
        fail("schema_version must be 1 or 2")

    required = V2_FIELDS if schema == 2 else COMMON_FIELDS
    missing = sorted(required - metadata.keys())
    if missing:
        fail(f"required fields are missing: {missing}")

    if metadata.get("kind") != "workflow-handoff":
        fail("kind must be workflow-handoff")
    handoff_id = metadata.get("handoff_id")
    if not isinstance(handoff_id, str) or path.name != f"{handoff_id}-handoff.md":
        fail("filename and handoff_id do not match")

    mode = metadata.get("mode")
    if mode not in MODE_TUPLES:
        fail("mode must be controlled or emergency")
    if (metadata.get("consistency"), metadata.get("resume_policy")) != MODE_TUPLES[mode]:
        fail("mode tuple is inconsistent")

    if schema == 2:
        source = metadata.get("mode_source")
        relation = (metadata.get("requested_mode"), mode)
        if source not in SOURCE_RELATIONS or relation not in SOURCE_RELATIONS[source]:
            fail("requested mode, mode source, and final mode are inconsistent")
        reason = metadata.get("mode_reason")
        if not isinstance(reason, str) or not reason.strip():
            fail("mode_reason must be non-empty")

    if task is not None and metadata.get("task") != task:
        fail("record task does not match the requested workspace")
    if active_item_id is not None and metadata.get("active_item_id") != active_item_id:
        fail("record active item does not match the selected plan item")

    record_task = metadata.get("task")
    if not isinstance(record_task, str) or not record_task.strip():
        fail("task must be non-empty")
    record_active_item = metadata.get("active_item_id")
    if record_active_item is not None and not isinstance(record_active_item, str):
        fail("active_item_id must be a string or null")
    active_item_text = metadata.get("active_item_text")
    if not isinstance(active_item_text, str) or not active_item_text.strip():
        fail("active_item_text must be non-empty")
    created_at = metadata.get("created_at")
    if not isinstance(created_at, str) or not created_at.strip():
        fail("created_at must be non-empty")

    headings = {line.strip() for line in body.splitlines() if line.startswith("## ")}
    missing_headings = sorted(BODY_HEADINGS - headings)
    if missing_headings:
        fail(f"record body sections are missing: {missing_headings}")

    # Verify that Markdown link parentheses in active_item_text are
    # encoded as \u0028 and \u0029 in the raw YAML source if present.
    if "active_item_text" in raw_metadata and "(" in active_item_text:
        yaml_line = next(
            (line for line in raw_metadata.splitlines()
             if line.strip().startswith("active_item_text:")),
            None,
        )
        if yaml_line and r"\u0028" not in yaml_line and r"\u0029" not in yaml_line:
            fail("active_item_text contains Markdown link parentheses but "
                 "raw YAML source does not use \\u0028 / \\u0029 encoding")


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate a workflow handoff record.")
    parser.add_argument("record", type=pathlib.Path)
    parser.add_argument("--task")
    parser.add_argument("--active-item-id")
    args = parser.parse_args()

    try:
        validate(args.record, args.task, args.active_item_id)
    except (OSError, ValueError, yaml.YAMLError) as exc:
        print(f"Invalid handoff record: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
