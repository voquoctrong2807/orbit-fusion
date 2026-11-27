# Orbit Fusion Development Status

**Current version:** 0.2 Edge Edition in progress

**Current branch:** `develop`

**Source baseline for this CI repair:** `c21b2f87405a4d80945934db3b0ac7b802ddb691`

**Kando baseline:** `3.0.1`, commit `6df468a66695ac504afebfff2c581a42296511b4`

**Baseline tag:** `orbit-fusion-kando-v3.0.1-61-baseline`

**Latest successful build:** none; no baseline package has been produced.
**Last observed CI:** 2026-11-27 — first Windows run failed at toolchain diagnostics; Linux unit tests and REUSE failed. Repair committed; subsequent CI is not yet verified.

## Completed

- Cloned the complete Kando Git history and retained the MIT license, upstream notices, documentation and test suite.
- Recorded the upstream remote as `upstream` and created `upstream-baseline` plus a baseline tag.
- Inspected the README, license, package metadata, lockfile, build configuration, source map, Windows backend, action/editor/configuration architecture, themes, tests and security boundaries.
- Added `KANDO_CODEBASE_AUDIT.md` with source references and keep/extend decisions.
- Repaired the missing direct `fs-extra` and type package declarations on `develop`; the original upstream baseline commit and tag are unchanged.
- `npm run tscheck` passes after the dependency repair.
- Added the `edge-profile` action through the Kando action schema, action registry, workflow executor, typed Settings IPC and existing action editor.
- Added Edge executable/profile discovery, profile selection, multiple HTTP(S) URLs, new-window/maximized options, custom executable/user-data directory fields, test launch and a read-only command preview.
- Added profile identifier/URL validation and argument-array process spawning with `shell: false`; the launcher refuses a missing profile and does not switch to the default profile.
- Added seven focused Edge helper tests; all seven pass when run directly.
- `npm run lint` and `npm run prettier` pass; `npm run tscheck` passes.

## In progress

- Establishing a reproducible Kando Windows build environment.
- Windows runtime acceptance for the Edge action.
- Translating the new action strings in additional locales.
- The reviewed patch was synchronized to the user-owned fork on `develop` as `c21b2f8`; the upstream baseline and main remain unchanged. The local DNS problem was not repaired.

## Pending

- Successful baseline build and runtime launch.
- Liquid Glass proof of concept and appearance controls.
- Project A source audit and feature matrix completed from the supplied archive; the archive remains unchanged in its original location and source was extracted to `../orbit-fusion-reference/project-a`.
- Provisional Kando-first architecture decision recorded; Windows validation is still required before it is final.
- Windows CI is active on GitHub. A repair aligns the runner with upstream, checks MSVC via vswhere, and requires both installer and ZIP before reporting packaging success.
- Windows integration, performance, packaging and release verification.

## Build blockers

- The repository pins Node 22; the machine currently has Node `v24.19.0`.
- `npm ci` reached `cmake-js compile`, which failed because no Visual Studio installation with the C++ workload was found.
- Electron Forge's Webpack build now resolves `fs-extra` but fails because the Windows native addon `build/Release/NativeWin32.node` was not built.
- `npm test` cannot collect tests because Electron's binary download fails in this environment (`fetch failed`).
- `npm run i18n:types` cannot run because the SWC Win32 binding is unavailable; the English generated resource type was updated to include the new keys.
- Current machine uses Node `v24.19.0` while `.node-version` pins Node `22`; no `cl.exe`/`vswhere.exe` was found and .NET SDK is absent (Project A only). The .NET 10 runtime is installed but cannot compile Project A.
- `github.com` name resolution returns Access denied in this environment. The repo and owner permissions were independently verified through the GitHub connector; direct git fetch/push and remote Actions inspection remain blocked here. No local DNS/network settings were changed.
- No package artifact was produced. No app launch or full-suite pass is claimed.

## Known issues / unverified

- The upstream checkout had direct `fs-extra` imports without direct dependency declarations. `develop` now declares `fs-extra` and `@types/fs-extra`; this is isolated as a baseline build repair.
- GitHub Linux CI ran the full suite; two Edge-specific tests failed because they exercised Windows-only entry points. The repair extracts platform-independent profile helpers while retaining Windows guards; rerun results pending.
- Windows tray, shortcuts, multiple displays, DPI scaling, transparency, startup and native calls have not been run.
- Idle/active CPU, memory, menu activation latency and frame pacing have not been measured.
- The Edge action's UI/process launch has not been exercised in the application; only helper behavior is verified.
- Project A's source is inspected, but no build, test, or UI/Edge runtime claim is made for it.
- GitHub Windows run 45972651677 failed before dependency installation because where.exe cl returned 1. Checks run 45972651727 passed TypeScript, ESLint, Prettier and E2E but failed two Edge tests and REUSE. SPDX annotations were added for the ten new documents. Both workflows must be rerun.

## Next priorities

1. Inspect the new GitHub CI runs and fix any remaining failures on `develop` without modifying main or upstream.
2. Run `.github/workflows/windows-build.yml` on the target repository, or use a Windows environment with the repository's Node 22 pin and C++ toolchain.
3. Build and launch the unmodified baseline and current branch; inspect artifacts and native addon loading.
4. Validate Edge profile launch with Edge closed, already running and multiple profiles/windows; distinguish process creation from profile/site verification.
5. Begin the Liquid Glass rendering proof of concept after the app is launchable.
