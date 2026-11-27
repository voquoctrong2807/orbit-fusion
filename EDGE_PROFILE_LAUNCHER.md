# Edge Profile Launcher

## Current implementation

The Microsoft Edge Profile action is integrated into Kando's existing workflow action system. It is available only when the active backend declares Edge profile support (currently Windows). It uses the existing Settings action picker/editor and menu-item appearance controls.

The action is stored in the versioned menu schema as:

```json
{
  "type": "edge-profile",
  "profileDirectory": "Profile 1",
  "urls": ["https://example.com"],
  "newWindow": true,
  "maximized": false,
  "executablePath": "",
  "userDataDirectory": ""
}
```

`profileDirectory` is Edge's internal directory identifier, not the display label. An empty `executablePath` uses discovery. An empty `userDataDirectory` uses `%LOCALAPPDATA%\\Microsoft\\Edge\\User Data`.

## Discovery and privacy

- Search standard system-wide, x86 and per-user Edge installation paths.
- Check Windows App Paths registry keys when standard locations do not resolve.
- Read only `profile.info_cache` fields used for display name, directory, and avatar metadata from `Local State`.
- Include profiles only when their directory exists.
- Do not inspect or modify cookies, passwords, history, tokens, or authentication databases.
- Support a user-selected `msedge.exe` and optional user-data directory through Settings.

## Launch safety

- URLs must parse and use `http:` or `https:`. URLs containing username/password credentials are rejected.
- Profile directory identifiers accept only ASCII letters, digits, spaces, underscores and hyphens.
- The executable must exist and be named `msedge.exe`.
- Launch uses `child_process.spawn(executable, args, { shell: false })`; the URL and every flag value are separate arguments.
- The selected profile must still exist in the user-data directory and in `Local State`. Missing profiles return an error instead of opening the default profile.
- `newWindow` adds `--new-window`. Turning it off lets Edge reuse its normal session/window behavior. `maximized` adds `--start-maximized`.
- Test Launch uses the same validation and launcher as a saved action. The command preview is display-only and is never executed by a shell.

## Settings fields

- Edge profile dropdown and Refresh profiles button.
- One website URL per line; multiple URLs are passed to Edge together.
- Open in a new window and Start maximized checkboxes.
- Manual Edge executable and optional custom user-data directory pickers.
- Test Launch feedback and read-only argument preview.
- The containing Kando menu item still uses the existing controls for its label, icon and color.

## Verification status

- Seven targeted helper tests pass for profile ID validation, URL validation, argument construction, session/window flags, command preview, `Local State` metadata filtering and deleted-profile handling.
- TypeScript check, ESLint and Prettier pass.
- The complete unit suite is blocked because Electron's binary download fails in the current environment.
- Windows app launch and profile isolation remain unverified until the native addon builds and the packaged app runs. Existing-session behavior, simultaneous Edge profiles, and manual executable selection still need Windows acceptance checks.
