<!-- SPDX-FileCopyrightText: OpenAI -->
<!-- SPDX-License-Identifier: MIT -->

# Orbit Fusion 0.3.0 Windows preview packaging

Download the Installer or Portable artifact separately from the Windows x64 build run.
GitHub Actions wraps each artifact in a ZIP. The Installer artifact contains exactly
OrbitFusion-v0.3.0-Setup-x64.exe. The Portable artifact contains exactly
OrbitFusion-v0.3.0-Portable-x64.zip; extract it fully and run OrbitFusion.exe.
Do not delete supporting files or move the executable alone.

Exit V0.2 before launching V0.3. The Windows build deliberately retains the previous
%APPDATA%/Kando userData path, including the single-instance lock and settings. The existing
portableMode.json and --config-dir overrides still work; copy a manually configured
portableMode.json and its data directory if switching portable folders. Back up the old
configuration before testing. V0.3 uses its own Squirrel installer identity; uninstall
the old V0.2 application only after verifying V0.3, and do not delete its config directory.
Orbit Fusion application version 0.3.0 is distinct from the preserved Kando settings
compatibility marker 3.0.1 to avoid rejecting or mis-migrating existing menus.

The update checker points to the Orbit Fusion fork. Original Kando source licenses,
credits, logos, internal protocol and compatibility identifiers are retained. No public
release or tag is created automatically. Windows packages are unsigned previews unless
a separate signing process is configured. CI checks archive contents; Windows desktop,
installer shortcut creation, config upgrade and Edge launching require real Windows
acceptance testing.
