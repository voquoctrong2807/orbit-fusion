# Windows build recovery report

**Date checked:** 2026-11-27

**Branch:** `develop`; commit `f175fd4e` contains the current Orbit Fusion changes. Its parent is the preserved baseline `6df468a66695ac504afebfff2c581a42296511b4`.
**Outcome:** no Windows package produced; runtime remains unverified.

## Pinned project requirements

- `.node-version` pins Node `22`; installed Node is `v24.19.0`, npm `11.17.0`.
- `package.json` pins Electron `^45.3.2`; lockfile resolves the actual install. `npm ci` runs `cmake-js compile` in `postinstall`.
- `CMakeLists.txt` sets C++17 and N-API 6. The Windows addon sources and CMake target are under `src/main/backends/windows/native/`; Forge package/make configuration is `forge.config.ts`.
- Electron binary retrieval is required for tests/package. Earlier `npm test` collection failed while Electron download returned `fetch failed`.

## Machine checks

- .NET 10.0.10 runtime is present, but no .NET SDK is installed; this only blocks Project A validation and does not satisfy Kando's native toolchain.
- `cl.exe` and `vswhere.exe` were not found in the checked locations. Earlier `npm ci` failed because no Visual Studio C++ installation/workload was detected.
- Python launcher exists; Python version, CMake availability and Windows SDK/MSVC workload were not confirmed in this check. The previous native build did not reach successful `NativeWin32.node` output.
- GitHub host resolution currently fails (`Could not resolve host: github.com`), so repository existence/permissions and CI execution could not be checked from this environment.

## Required recovery path

1. Run on Windows with the pinned Node 22 from `.node-version`.
2. Install/enable Visual Studio Build Tools with the C++ workload, supported MSVC toolset, Windows SDK, CMake and Python as required by `cmake-js`/node-gyp. A typical elevated PowerShell install command is `winget install --id Microsoft.VisualStudio.2022.BuildTools --exact --override "--quiet --wait --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"`. Node 22 must match `.node-version`; use a version manager or the official Node.js 22 distribution rather than an unpinned current LTS. No system installation was attempted here because it changes machine-wide developer tooling and may require administrator approval.
3. Reinstall using `npm ci`; preserve `package-lock.json`. Confirm the native addon is compiled for x64 and rebuilt/resolved by Electron Forge for the pinned Electron runtime. Do not reuse binaries from another Electron/architecture build.
4. Obtain the pinned Electron binary; run TypeScript, lint, formatting, focused Edge tests and the complete unit suite.
5. Run the Windows workflow and inspect both portable ZIP and Squirrel installer artifacts. Launch the built app and perform the acceptance plan before calling it installable.

## CI added

`.github/workflows/windows-build.yml` uses the repository Node pin, performs a lockfile install (including native compilation), runs static checks and both Edge-focused/full tests, builds x64 Forge packages, and uploads packages plus install/package logs. It is committed locally but the push to the verified user-owned repository failed at DNS resolution, so no GitHub Actions run exists yet.
