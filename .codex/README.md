# Codex Local Configuration

The kit does not ship an active Codex configuration, credentials, MCP servers,
plugins, telemetry hooks, or external endpoints. Those settings depend on the
target project's authorization, privacy, and operations policy.

Create `.codex/config.toml` locally only after reviewing the integration. The
file is ignored by the bundled `.gitignore`. Project-wide behavior belongs in
`AGENTS.md` and `.agents/`; personal settings must not become workflow policy.
