# Architecture decision record: Kando-first

**Status:** Provisional; pending Windows runtime validation.

**Date:** 2026-11-27

## Context

Orbit Workspace (Project A) is a separate .NET 10/WPF reference application. Orbit Fusion (Project B) is based on Kando at upstream commit `6df468a66695ac504afebfff2c581a42296511b4` and already has an Edge Profile action integrated with Kando's menu/action/editor architecture. Project A has not been built or runtime-tested. Project B's Windows native module is not built locally.

## Decision

Use Kando as the provisional application shell. Preserve its radial menu engine, nested navigation, gestures, graphical editor, theme system, animation and desktop integration. Keep Project A in a separate reference directory and compare behavior without merging incompatible C# and TypeScript trees or embedding WPF in Electron. Add no helper/background process unless a demonstrated Windows requirement cannot be met in Kando.

## Consequences

- Kando's existing menu settings remain the authoritative configuration.
- Orbit features should use Kando's action, workflow and editor systems.
- Project A can inform Windows profile discovery, backup, validation and release acceptance, but its code is not automatically reusable.
- Native Windows packaging remains tied to Electron, Node, CMake/MSVC, Electron ABI/N-API and Forge; Project A's .NET packaging workflow is not interchangeable.
- Liquid Glass is a theme layer and should preserve current Kando interactions, with simulated glass fallback.

## Validation required before finalizing

Build the preserved upstream baseline and current branch on Windows x64; launch the app; confirm the NativeWin32 addon, tray, global shortcut, radial navigation, menu editor, multiple displays/DPI and themes. Test Edge with it closed, already running, multiple profiles and missing profile. Distinguish process start from verified intended profile/site. Measure baseline and theme performance. Revisit this ADR if a required Windows capability cannot be supported in Kando without a fragile integration.
