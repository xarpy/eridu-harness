# GitHub Copilot adapter

> Status: adapter v0.1.0 is implemented and locally validated; current behavioral and bilingual host validation is pending.

This adapter materializes the host-neutral Eridu core as native GitHub Copilot customizations. It never modifies canonical files under `eridu/`.

## Scopes

- `user` (default): installs reusable customizations in `~/.copilot/`.
- `workspace`: installs team-shareable customizations in `.github/` of an explicit consumer project.

The Eridu repository remains the source of truth. The adapter produces a removable, hash-verified projection for the selected scope.

## Materialized capabilities

- six native agent definitions;
- ten native skill definitions;
- shared governance and language instructions;
- managed ownership manifest;
- safe `install`, `update`, `doctor`, and `uninstall` lifecycle.

Hooks, marketplace packaging, and MCP integrations are separate future phases. They require their own capability and security decisions.

## Commands

Personal installation:

```bash
npm run copilot -- install --scope user --yes
npm run copilot -- doctor --scope user
```

Workspace installation:

```bash
npm run copilot -- install --scope workspace --target /path/to/project --yes
npm run copilot -- doctor --scope workspace --target /path/to/project
```

Update and removal use the same scope and target arguments:

```bash
npm run copilot -- update --scope user --yes
npm run copilot -- uninstall --scope user --yes
```

`--yes` confirms the resolved destination. Without it, mutating operations refuse to write and display the target. `doctor` is read-only.

Run `npm run copilot:test` for isolated lifecycle tests. Tests use temporary directories and do not write to the real user profile.

See [contract.md](contract.md) for the full projection, ownership, and safety contract.
