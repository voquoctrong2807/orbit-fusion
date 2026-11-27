# Project A audit — Orbit Workspace

## Scope and evidence

The supplied `OrbitWorkspace-source.zip` was extracted without modifying the archive to `orbit-fusion-reference/project-a`. This review is source inspection only. The archive has no successful Windows build or runtime evidence; its `TEST_PLAN.md` says no build or tests had run, and this machine has .NET runtimes but no .NET SDK.

## Edge discovery and launch

`src/OrbitWorkspace.App/EdgeProfileService.cs` checks the standard Program Files and Local AppData paths, then the 32-bit and 64-bit App Paths registry keys under HKCU and HKLM. It reads only `profile.info_cache` in Edge `Local State`, maps display names to directory identifiers, and skips profile folders that do not exist. It allows an optional custom user-data root. The launch path uses `ProcessStartInfo.ArgumentList` and `UseShellExecute = false`, validates HTTP(S), requires an existing selected profile and launches all configured URLs. It always adds `--new-window`; maximize and launch testing are absent. Malformed Local State JSON bubbles up as an exception. The profile identifier is path-checked, though custom root canonicalization is less explicit than Project B's checks.

Project B's implementation is in `src/main/edge-profile.ts`, `src/main/actions/edge-profile.ts`, and `src/settings-renderer/components/menu-properties/actions/EdgeProfileActionConfig.tsx`. It also discovers standard paths/registry entries and reads only profile metadata. The editor supports a custom executable, custom user-data directory, multiple URLs, new-window and maximized flags, a read-only argument preview, profile refresh, and Test Launch. It launches with `spawn(..., { shell: false })`, validates HTTP(S), rejects URL credentials and refuses a missing profile. The dropdown combines display label and stable directory ID, so duplicate display names remain distinguishable. Actual Windows/Edge behavior is still unverified; process spawn is not proof that Edge opened the intended profile or rendered the sites.

Neither implementation reads cookies, passwords, tokens, or authentication databases. Project A's action passes URLs as separate arguments. Kando's settings test uses the same launcher as execution; it reports process startup, not browser-level success.

## Configuration and GUI

Project A files: `src/OrbitWorkspace.App/ConfigurationService.cs` and `Models.cs`. JSON writes are staged through a temporary file; existing configuration is backed up, and invalid JSON/schema is copied to a timestamped recovery file. Validation currently checks schema version and duplicate IDs/action names, but not null nested collections, numeric ranges, URL validity for every item, hotkey validity, or all malformed structures. Timestamp resolution is one second and backup copies overwrite when repeated in the same second.

The GUI is `MainWindow.xaml` and `MainWindow.xaml.cs`. It has basic item add/remove/edit, action selection, profile refresh, URL entry and save. Only `Current.Menus[0]` is edited. Several Settings sidebar entries have no demonstrated page handlers; items cannot be reordered through a dedicated control, duplicated, or nested. Refresh attempts to restore the selected profile ID, but runtime UI behavior has not been tested. Hotkey parsing is limited. `RadialWindow.xaml` and `.cs` use fixed 420-unit canvas/window geometry, a single menu's items and a basic translucent style; there is no Liquid Glass implementation or live appearance preview. Single-instance behavior is not evident in `App.xaml.cs`.

Project B already provides Kando's established menu graph, nested submenu navigation, item ordering/drag-and-drop, themes, animations, action editor, and Settings persistence. The Edge action is integrated into those existing patterns, and Project A should remain an independent reference rather than a second application embedded into Electron.

## Windows build and release

Project A targets `net10.0-windows` with WPF and Windows Forms. `.github/workflows/release.yml` runs `dotnet test`, calls `build-release.ps1` for self-contained single-file `win-x64` publish, installs Inno Setup and packages an installer. The archive's `TEST_PLAN.md` explicitly marks the app and Edge behavior unverified. These workflows are useful as evidence of Project A's intended release shape, not reusable build steps for Kando.

Kando's own native Windows implementation is `src/main/backends/windows/native/` and the Electron Forge packaging is `forge.config.ts`; they have different runtime/toolchain requirements. Project A's .NET workflow cannot build or package Kando.

## Recommendations

- Keep Kando as the provisional product shell; validate it on Windows before making this architecture final.
- Keep Project A isolated as an audit/reference. Port no C# source into the Electron application.
- Preserve Project B's Edge UI and safe argument launching. Extend tests for malformed Local State, duplicate names, refresh preservation and discovery edge cases before runtime acceptance.
- Keep the release claim at “not built / not runtime verified” until a Windows CI artifact launches and passes the acceptance scenarios.
- Treat Project A configuration import as a future, explicit preview/backup migration. Never execute imported actions automatically.
