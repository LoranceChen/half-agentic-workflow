---
name: markdown-quality-tools
description: Install, verify, or troubleshoot markdownlint-cli2 and Lychee when a documentation quality gate needs them.
argument-hint: "<install, verify, or upgrade>"
allowed-tools: Read, Glob, Grep, Bash(command -v *), Bash(markdownlint-cli2 *), Bash(lychee *), Bash(npm *), Bash(brew *), Bash(winget *), Bash(scoop *), Bash(choco *)
---

# Markdown Quality Tools

This skill manages two independent CLIs. Repository rules remain in
`.markdownlint-cli2.yaml` and `lychee.toml`.

| Tool | Purpose | Tested Baseline |
|------|---------|-----------------|
| `markdownlint-cli2` | Markdown structure and formatting | `0.23.0` |
| `lychee` | Local links, anchors, and optional external links | `0.24.2` |

## Procedure

1. Check `command -v` and each tool's version. Do not reinstall a suitable
   existing version.
2. If a tool is missing, use the target platform's user-level package manager
   or the tool's official release artifact. Do not use `sudo` by default.
3. Network downloads, package installation, and writes outside the workspace
   follow the active runtime's authorization policy.
4. Pin versions in automation. For downloaded binaries, verify the checksum
   published with that release.
5. Recheck versions, then run a smoke check against one explicit Markdown file.
6. Return to the original documentation task and run both quality gates against
   only its changed Markdown files.

```bash
markdownlint-cli2 --no-globs -- README.md
lychee -- README.md
```

If installation is blocked, report the missing tool and leave the Markdown gate
unverified. Do not claim a pass based on visual inspection alone.
