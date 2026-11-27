# Orbit Fusion Development Status

**Current version:** 0.2 Edge Edition in progress

**Current branch:** `develop`

**Current commit:** `f175fd4e` (`feat: add Orbit Fusion Edge profile action`)

**Kando baseline:** `3.0.1`, commit `6df468a66695ac504afebfff2c581a42296511b4`

**Baseline tag:** `orbit-fusion-kando-v3.0.1-61-baseline`

**Latest successful build:** none; no baseline package has been produced.
**Last build attempt:** 2026-11-27 — failed before packaging; details below.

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
- GitHub destination: `origin` is configured as `https://github.com/voquoctrong2807/orbit-fusion.git`; the owner independently verified repository existence and permissions. Commit `f175fd4e` is local only; push of `develop`, `upstream-baseline`, and the baseline tag failed because this environment cannot resolve `github.com`.

## Pending

- Successful baseline build and runtime launch.
- Liquid Glass proof of concept and appearance controls.
- Project A source audit and feature matrix completed from the supplied archive; the archive remains unchanged in its original location and source was extracted to `../orbit-fusion-reference/project-a`.
- Provisional Kando-first architecture decision recorded; Windows validation is still required before it is final.
- Windows CI workflow committed on `develop`; it has not run because no push/Actions execution is possible from this environment.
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
- Electron binary download remains unavailable, so the complete upstream unit suite has not run.
- Windows tray, shortcuts, multiple displays, DPI scaling, transparency, startup and native calls have not been run.
- Idle/active CPU, memory, menu activation latency and frame pacing have not been measured.
- The Edge action's UI/process launch has not been exercised in the application; only helper behavior is verified.
- Project A's source is inspected, but no build, test, or UI/Edge runtime claim is made for it.
- The Windows workflow is a local change only and remains unexecuted.

## Next priorities

1. Restore GitHub connectivity, then push the reviewed `develop` commit, `upstream-baseline`, and baseline tag only to this user-owned fork.
2. Run `.github/workflows/windows-build.yml` on the target repository, or use a Windows environment with the repository's Node 22 pin and C++ toolchain.
3. Build and launch the unmodified baseline and current branch; inspect artifacts and native addon loading.
4. Validate Edge profile launch with Edge closed, already running and multiple profiles/windows; distinguish process creation from profile/site verification.
5. Begin the Liquid Glass rendering proof of concept after the app is launchable.
