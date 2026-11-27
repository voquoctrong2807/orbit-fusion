# Kando Codebase Audit — Orbit Fusion Baseline

**Audit date:** 2026-11-27
**Upstream:** `https://github.com/kando-menu/kando`
**Checked-out version:** `3.0.1`
**Commit:** `6df468a66695ac504afebfff2c581a42296511b4` (`v3.0.1-61-g6df468a6`)
**License:** MIT for source; the repository uses REUSE metadata because documentation and assets may use other licenses.
**Audit scope:** This document describes the unmodified upstream baseline at the commit above. Runtime behavior and Windows integration were not successfully launched or measured. Custom work is on `develop` and should not be read back into this baseline snapshot.

## Summary

Kando is already a mature Electron application with a main process, a full-screen menu renderer, a dedicated React settings renderer, typed preload APIs, platform backends, a registry-driven workflow/action model, versioned Zod schemas, and existing unit and Playwright end-to-end suites. Preserve this foundation. Orbit Fusion's Edge feature should be added as a typed action and editor configuration using the existing action and workflow boundaries. Theme work should extend Kando's theme mechanism and preserve the existing themes.

The repository is currently on `develop`, with the unmodified upstream commit recorded on `upstream-baseline` and tag `orbit-fusion-kando-v3.0.1-61-baseline`. The upstream remote is named `upstream`. No user-owned repository URL was supplied, so there is no `origin` remote yet.

The baseline package build was attempted and did not complete. The install's native `postinstall` cannot compile `NativeWin32.node` because Visual Studio with the C++ workload is not installed. The first Webpack attempt also reported `fs-extra` missing at the project root. Since the unmodified checkout imported `fs-extra` without declaring it directly, a focused dependency repair was applied on `develop` by adding `fs-extra` and `@types/fs-extra` (already present in the lockfile transitively). Typecheck then passed, and Webpack advanced to the expected missing native addon. No successful package build is claimed.

## Component inventory and recommendations

| Component | Verified implementation and source paths | Strengths | Limitations / risks | Decision |
|---|---|---|---|---|
| Electron main process and lifecycle | `src/main/index.ts`, `src/main/app.ts` | Centralized app startup; single-instance lock; tray, notifications, IPC and command-line handling | Startup changes can affect every platform and secondary-instance behavior | **KEEP**; add new capability behind narrow services |
| Menu and Settings windows | `src/main/menu-window.ts`, `src/main/settings-window.ts` | Full-screen transparent menu overlay; Settings window state is persisted and restored; Electron context isolation and sandbox are enabled for menu renderer | Transparent overlay and native material behavior are OS-specific; verify fullscreen and mixed-DPI behavior on Windows | **KEEP**; extend only after Windows runtime checks |
| Windows integration | `src/main/backends/windows/backend.ts`, `src/main/backends/windows/native/Native.cpp`, `Native.hpp`, `index.ts`, `CMakeLists.txt` | Win32 addon provides focused-window information, open-window enumeration/focus, pointer/key simulation and installed-app icons; Electron screen APIs convert coordinates to DIP | Requires compiled native addon and Windows C++ toolchain; app enumeration is populated at backend initialization; no Edge profile discovery observed | **KEEP**; add Edge discovery as a separate main-process service, not to the generic backend |
| Backend abstraction and shortcut handling | `src/main/backends/backend.ts`, `src/main/backends/index.ts`, platform backend directories | Shared backend contract; backend selected for OS/session; global shortcut binding centralized, with platform-specific implementations where needed | Hotkey and mouse-trigger support varies by backend/session; do not assume all trigger modes work identically on Windows | **KEEP**; document capabilities using existing backend metadata |
| Radial geometry and placement | `src/common/math/index.ts`, `src/menu-renderer/menu.ts`, `src/menu-renderer/selection-wedges.ts`, `src/menu-renderer/wedge-separators.ts`, `src/main/menu-window.ts` | Geometry helpers and renderer separation; menu window moves to the display nearest the pointer and uses Electron display scale information | Boundary and mixed-DPI correctness require Windows execution tests | **KEEP**; add focused tests for any geometry changes |
| Pointer, gesture and gamepad input | `src/menu-renderer/input-methods/pointer-input.ts`, `gesture-detector.ts`, `input-method.ts`, `gamepad-input.ts`, `gamepad.ts`, `scroll-accumulator.ts` | Gesture recognizer supports marking/turbo-style input; pointer, touch, scroll and gamepad input are separated into modules; thresholds are configurable | Global mouse activation is backend/platform-dependent; gesture refinements risk changing established interaction | **KEEP**; avoid replacing gesture engine |
| Menu navigation and action selection | `src/menu-renderer/menu.ts`, `rendered-menu-item.ts`, `center-text.ts`, `src/main/menu-window.ts` | Distinct renderer and host responsibilities; menu supports nested navigation and workflows | Selection changes need renderer plus host regression coverage | **KEEP** |
| Action types and execution | `src/common/action-type-registry.ts`, `src/common/settings-schemata/menu-settings-v2.ts`, `src/main/workflow-executor.ts`, `src/main/actions/` | Typed action metadata registry drives discoverability; sequential workflow executor supports delays, commands, URI/file opening, macros, window focus, IPC messages and menu navigation | `execute-command` is an existing arbitrary command capability and must not be reused with unsanitized generated command strings; a dedicated Edge action needs typed arguments and safe process spawning | **EXTEND** with a dedicated Edge action and action editor |
| URI opening | `src/main/actions/open-uri.ts`, `src/settings-renderer/components/menu-properties/actions/OpenURIActionConfig.tsx` | Existing action and editor cover generic URLs via the system URI handler | Does not select an Edge profile; using it would lose the core per-profile behavior | **KEEP** for generic URIs; create a separate Edge action |
| Settings persistence and migration | `src/main/settings/settings.ts`, `general-settings.ts`, `menu-settings.ts`, `settings-window-state.ts`; `src/common/settings-schemata/` | Versioned schemas (including menu/general V1/V2), Zod validation, readers/migration and export schemas are already present | New fields/actions need explicit schema and migration compatibility; do not hand-edit persisted user settings | **KEEP**; extend schemas and migration utilities |
| Graphical menu editor | `src/settings-renderer/components/menu-list/`, `menu-properties/`, `menu-preview/`, `WorkflowEditor.tsx`, `ActionPicker.tsx`, `ActionList.tsx` | Existing Settings provides menu collection management, action picker/editor, workflow list and preview; substantial reusable UI exists | Dedicated Edge controls belong in the action editor; a Settings redesign would add avoidable risk | **EXTEND**; preserve existing editor structure |
| IPC and preload boundary | `src/common/ipc/`, `src/common/common-window-api.ts`, `src/menu-renderer/preload.ts`, `src/settings-renderer/preload.ts`, renderer window API files | Shared IPC types and narrow renderer-facing APIs; context isolation and sandbox are enabled for the menu window | Any new profile discovery/test-launch operation must be represented in typed IPC and validated in the main process | **KEEP**; add narrowly scoped typed IPC methods |
| Themes, appearance and animation | `assets/menu-themes/` (`clean-circle`, `default`, `neon-lights`, `purity`, `rainbow-labels`), `src/menu-renderer/menu-theme.ts`, `src/menu-renderer/index.scss`, `src/main/utils/safe-theme-parse.ts` | Themes are data/CSS based, include presets and user-customizable theme support; parsing has a safe utility; current themes should remain available | Menu transparency in Electron does not itself blur pixels from other desktop applications; CSS `backdrop-filter` is not evidence of desktop-wide blur; no Liquid Glass theme or performance benchmark was verified | **EXTEND**; start with a renderer proof of concept and fallback theme |
| Icon themes | `src/common/icon-themes/`, `assets/icon-themes/` | Registry includes system, file, emoji, base64, Material Symbols, Simple Icons and fallback themes | Windows icon enumeration depends on native addon; custom icons should remain within current model | **KEEP** |
| Tray and startup | `src/main/app.ts` | Tray icon flavor and menu are configurable; single-instance protection is present | Tray and startup registration not runtime-verified in this environment | **KEEP**; test on Windows before claiming support |
| Packaging | `package.json`, `forge.config.ts`, `packaging/webpack/`, `packaging/rpm/`, `assets/installer/` | Electron Forge scripts cover Windows Squirrel and ZIP plus Linux/macOS makers; webpack has separate main/renderer/preload builds | No baseline package emitted; the Windows maker was not reached successfully | **KEEP**; resolve build prerequisites before changing packaging |
| Tests | `test/unit-tests/`, `test/e2e-tests/`, `playwright.config.ts` | Unit suites cover math, settings/migration, pointer input, IPC, workflow utilities and theme parsing; E2E suites cover menu, editor, persistence and action execution | Tests were not run as part of this audit; Windows-only interactions require a Windows runtime | **KEEP**; add Edge-focused tests when implementing the action |

## Verified architecture map

- **Electron main entry / lifecycle:** `src/main/index.ts` parses CLI options and obtains a single-instance lock, then initializes the app and backend.
- **Application orchestration / tray / menu management:** `src/main/app.ts`.
- **Menu BrowserWindow / host-side navigation and workflow dispatch:** `src/main/menu-window.ts`.
- **Settings BrowserWindow:** `src/main/settings-window.ts`.
- **Windows backend and native bridge:** `src/main/backends/windows/backend.ts`, `src/main/backends/windows/native/`.
- **Backend contract and selection:** `src/main/backends/backend.ts`, `src/main/backends/index.ts`.
- **Actions:** typed models and metadata in `src/common/action-type-registry.ts`; validation in `src/common/settings-schemata/menu-settings-v2.ts`; execution in `src/main/workflow-executor.ts` and `src/main/actions/`.
- **Menu renderer:** `src/menu-renderer/index.ts`, `menu.ts`, `rendered-menu-item.ts`, input modules and theme/style files.
- **Settings editor:** `src/settings-renderer/index.tsx`, `components/menu-list/`, `components/menu-properties/`, and `components/menu-preview/`.
- **Renderer/main boundary:** preload scripts and shared typed APIs in `src/common/ipc/`, `src/common/common-window-api.ts`, and each renderer's API module.
- **Configuration:** schemas in `src/common/settings-schemata/`; persistence and migration in `src/main/settings/`.
- **Build/test:** `forge.config.ts`, `packaging/webpack/`, `test/unit-tests/`, and `test/e2e-tests/`.

## Windows-specific observations

The Windows backend reports a transparent Settings flavor for Windows build `10.0.22621` or later. Settings configuration uses Electron `backgroundMaterial: 'acrylic'` when transparency is enabled; this code path must not be treated as proof that the radial menu can blur arbitrary desktop content. The menu itself is a transparent, frameless, taskbar-skipping full-screen overlay. Windows native functionality comes from a CMake-built Node addon. The backend reads the focused window and raw pointer through Win32 and converts pointer coordinates through Electron's screen module.

At the audited upstream commit there was no dedicated Edge profile action, Local State reader, or profile dropdown. Existing `open-uri` delegates generic URI opening; it cannot guarantee a chosen Edge profile. The later `develop` implementation is documented in `EDGE_PROFILE_LAUNCHER.md` and has not yet had a Windows runtime acceptance run.

## Baseline environment and build record

| Check | Result |
|---|---|
| Git checkout | Full-history clone; clean upstream commit `6df468a66695ac504afebfff2c581a42296511b4` |
| Branch/tag | `upstream-baseline`, `develop`, and `orbit-fusion-kando-v3.0.1-61-baseline` created locally |
| Remotes | `upstream` points to Kando; `origin` is pending a user-owned repository URL |
| Node | Installed `v24.19.0`; repository `.node-version` requests Node `22` |
| npm | Installed `11.17.0` |
| Locked dependency install | Reached `postinstall`; failed because Visual Studio C++ build tools could not be found for `cmake-js compile` |
| Focused dependency repair | Added `fs-extra@^9.1.0` and `@types/fs-extra@^9.0.13` to `devDependencies`; no application source was changed |
| Typecheck | `npm run tscheck` passed after the dependency repair |
| Package build | Attempted with Electron Forge; after the repair, Webpack failed only because `build/Release/NativeWin32.node` was absent |
| Unit tests | Attempted; stopped before test collection because Electron's binary download failed (`fetch failed`) |
| App launch | Not run; package is incomplete |
| Windows interaction / performance | Unverified |

Build logs also reported missing optional `bufferutil` and `utf-8-validate` modules. Do not infer runtime performance, DPI correctness, Edge launch behavior, or release readiness from source inspection alone.

## Recommended next steps

1. Install/use Node 22 and a supported Visual Studio C++ build toolchain, then reproduce the native build.
2. Obtain the Electron binary from an accessible source so unit tests can execute.
3. Obtain a successful baseline package before custom code; keep the upstream baseline tag intact.
4. Add the Edge action through the action registry, schema, main-process executor/service, typed IPC and existing Settings action editor.
5. Add automated tests for profile metadata parsing, validation, launch argument construction and missing profiles before Windows end-to-end acceptance.
6. Build a small glass rendering proof of concept; separately verify renderer-internal blur and desktop backdrop behavior.
7. Request Project A's repository when available; do not claim comparative findings until it has been inspected.
