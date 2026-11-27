# Orbit Workspace configuration migration guide

**Status:** importer is not implemented. No Project A configuration has been read or modified by this audit.

## Authority and source

Kando menu settings V2 in `src/common/settings-schemata/menu-settings-v2.ts` remain the authoritative Orbit Fusion configuration. Project A's schema is defined in `outputs/orbit-fusion-reference/project-a/src/OrbitWorkspace.App/Models.cs`; its files are JSON under the app's local application-data directory. The original config must remain untouched.

## Proposed mapping

| Project A field | Kando target | Migration note |
|---|---|---|
| Menu name | Root item `name` and/or menu metadata | Preview if menu identity/tags need user choice |
| Item name | Child item `name` | Direct mapping |
| ActionType `EDGE_PROFILE` | Workflow action `edge-profile` | Preserve profile directory and URLs; require profile confirmation |
| `ProfileDirectory` | `profileDirectory` | Stable directory ID, never display name |
| `Url`, `Urls` | `urls[]` | Normalize only valid HTTP(S); show rejected entries |
| `EdgeExecutablePath` | `executablePath` | Keep only if path still exists; otherwise leave auto-discovery |
| `UserDataRoot` | `userDataDirectory` | Validate root and selected profile before import |
| `Icon` | Kando item `icon` | Preview unsupported emoji/font/glyph rendering |
| `Color` | Theme/item appearance if supported | Do not silently create unsupported per-item styling |
| `Order`, `Visible` | Child order and visibility if supported | Report fields with no exact target |
| `Hotkey` | Menu `shortcut` | Parse/validate in Kando format; report conflicts or unsupported syntax |
| `Radius`, `ButtonSize`, `Opacity`, `Theme` | Theme/settings if supported | Require preview; do not map numeric values blindly across geometry systems |
| `LAUNCH_APPLICATION`, `OPEN_URL`, `OPEN_SETTINGS` | Existing Kando workflows | Preview each command and mark unsupported or ambiguous cases |

## Required importer behavior

The future importer must offer file selection, schema validation, a field-by-field preview and explicit confirmation. Before writing, create a timestamped backup of destination Kando settings. Never execute imported actions during preview/import. Preserve existing Kando menus unless the user chooses a merge/replace policy. Report skipped fields and invalid URLs/profiles. Use atomic save and leave the source file unchanged. Tests should cover malformed JSON, duplicate IDs/names, multiple URLs, profile IDs with spaces, invalid paths, hotkey conflicts and partial imports.
