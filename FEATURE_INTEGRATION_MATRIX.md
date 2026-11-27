# Feature integration matrix

| Capability | Project A: Orbit Workspace | Project B: Kando + Orbit changes | Decision |
|---|---|---|---|
| Radial menu | Basic WPF radial window; fixed canvas geometry; only first menu is active | Existing Electron radial engine, nested menus, themes, gestures and animation | Keep Kando engine; evaluate on Windows before final architecture decision |
| Edge executable discovery | Standard paths plus 32/64-bit HKCU/HKLM App Paths registry | Standard paths plus Windows registry query; manual `msedge.exe` path | Retain Kando discovery; verify registry coverage on Windows |
| Profile discovery | Reads `Local State` `profile.info_cache`; maps display name to folder; skips absent folders | Same metadata source; validates folders and identifiers; dropdown shows `Name (directory)` | Retain Kando implementation; test malformed state, duplicate labels and refresh selection |
| Custom user-data root | Supported in item model and launch args | Supported in action settings and launch args | Retain; test isolated/custom roots and profile existence |
| URLs | List supported; HTTP(S) validated at launch | Multi-line URL editor; HTTP(S) validation and embedded-credential rejection | Retain Kando; add regression tests for all URLs |
| Process safety | `ArgumentList`, `UseShellExecute=false`; always opens a new window | `spawn` with argument array, `shell:false`; selectable new-window/maximized modes | Retain Kando; verify Edge closed/running/multiple-profile cases |
| Test launch and command preview | Not present | Both present in the action editor | Retain; label test result as process-start evidence only |
| Configuration backup | Temp-file save, backup, corrupt-file recovery; validation incomplete | Kando schema and settings persistence/migrations | Keep Kando as authority; design importer preview/backup separately |
| No-code customization | Basic item editor; several sidebar placeholders; no item reorder/nesting/duplicate | Existing graphical Kando editor supports nested menu items, ordering, icons, themes and shortcuts | Extend existing editor only where Orbit actions need controls |
| Liquid Glass | Not implemented | Kando theme system exists; Orbit Glass theme not implemented | Add a separate theme after P0 Windows build/runtime proof |
| Windows build | .NET 10/WPF workflow; no local successful build evidence | Electron + NativeWin32 C++ module; local build blocked by missing VS C++ tools and Node mismatch | Separate build pipelines; use Kando's Windows CI |
| Workspace multi-action | Not implemented | Kando workflows already sequence actions and delays | Reuse workflow engine after Edge Edition acceptance; do not create another process |
| Configuration migration | Project A JSON schema in `Models.cs` | Kando menu settings schema V2 | Future optional importer; preview, backup, field diagnostics; no automatic execution |

Source evidence: Project A paths are relative to `outputs/orbit-fusion-reference/project-a`; Project B paths are relative to this repository. See `PROJECT_A_AUDIT.md` and `BUILD_RECOVERY_REPORT.md`.
