# ORBIT FUSION — MASTER DEVELOPMENT PLAN V2

## 01. ROLE & MISSION

Act as a Senior Desktop Software Architect, Electron Engineer, TypeScript Developer, Windows System Integration Engineer, UI/UX Designer, Open-Source Maintainer, and QA Automation Engineer.

Your mission is to develop a production-ready personal Windows productivity launcher by combining the best capabilities of two independent projects:

**Project A — Orbit Workspace**

A custom Windows desktop radial menu application developed independently using the original Orbit Workspace Master Development Plan.

**Project B — Kando Fork**

A complete fork of the existing open-source Kando desktop radial menu application.

**Final Product — Orbit Fusion**

A unified, highly customizable desktop productivity application that combines:

- Kando's mature radial menu experience.
- Kando's gesture navigation and animation capabilities.
- Kando's existing graphical menu editor.
- Orbit Workspace's dedicated Microsoft Edge Profile Launcher.
- Orbit Workspace's personalized productivity workflows.
- An enhanced Liquid Glass visual design system.
- A configuration-driven, no-code customization experience.

Do not blindly rewrite functionality that already exists and works reliably in Kando.

Do not blindly merge incompatible codebases.

Research, compare, benchmark, select, adapt, integrate, and improve.

The final product must be optimized for the user's actual daily workflow rather than becoming an unnecessarily complicated general-purpose application.

---

## 02. SOURCE REPOSITORIES

### Primary upstream repository

Kando:

https://github.com/kando-menu/kando

Official documentation:

https://kando.menu/

### Project A repository

ORBIT_WORKSPACE_REPOSITORY = TO_BE_PROVIDED

The original Orbit Workspace project may still be under development.

Do not block the initial Kando fork and development process while waiting for Project A.

When Project A becomes available, inspect its complete source code, architecture, configuration system, UI implementation, tests, and working features.

### Additional research references

- https://github.com/dumbeau/AutoHotPie
- https://github.com/danielchalmers/RadialActions
- https://github.com/RyuuMeow/GoPieMenu
- https://github.com/cmm-cmm/Action-Wheel

Verify that repositories are accessible and relevant before using them.

Do not assume that every referenced repository is maintained, compatible, or suitable for code reuse.

---

## 03. NON-NEGOTIABLE PRODUCT PRINCIPLES

1. Preserve Kando's best existing functionality.
2. Prioritize the user's Microsoft Edge multi-profile workflow.
3. All ordinary menu customization must be available through graphical Settings.
4. No hardcoded user-specific menu items.
5. No source-code editing required for adding websites or changing profiles.
6. Maintain a working application throughout development.
7. Prefer existing reliable implementations over unnecessary rewrites.
8. Preserve upstream license obligations.
9. Do not sacrifice performance for visual effects.
10. Do not claim successful testing without evidence.
11. Do not replace functional components with visual mockups.
12. Preserve user configurations across updates.
13. Avoid unnecessary architectural complexity.
14. Keep all core functionality available offline.

---

## 04. PHASE 0 — FORK AND PRESERVE KANDO

Fork the complete Kando repository, including its relevant source code, documentation, build configuration, tests, and Git history.

If direct GitHub fork permissions are unavailable, clone the repository and prepare an independent repository while preserving upstream attribution.

Before modifying the application:

- Inspect the current README.
- Inspect the license.
- Inspect package.json.
- Inspect dependency lockfiles.
- Inspect Electron and Node.js version requirements.
- Inspect existing build and packaging scripts.
- Inspect the complete source directory structure.
- Inspect existing Windows integration.
- Inspect native modules.
- Inspect existing menu themes.
- Inspect existing icon themes.
- Inspect existing action types.
- Inspect the graphical menu editor.
- Inspect configuration persistence.
- Inspect upstream issues related to Windows performance and transparency.

Record the exact upstream version and commit SHA.

Create a clean baseline build before implementing custom features.

Preserve a baseline Git tag for future comparison.

Do not upgrade all dependencies automatically.

Do not modify existing architecture until the original application has been successfully understood.

### Git repository strategy

Maintain:

- upstream: Original Kando repository.
- origin: User-owned Orbit Fusion repository.

Recommended branches:

- upstream-baseline
- develop
- feature/edge-profile-launcher
- feature/liquid-glass
- feature/settings-enhancement
- integration/orbit-workspace
- release
- main

Keep commits focused and reversible.

Do not force-push or overwrite existing user work.

Preserve a stable baseline that can always be restored.

---

## 05. PHASE 1 — COMPLETE KANDO CODEBASE AUDIT

Create a detailed technical audit of the existing Kando implementation.

Map the actual source files and modules responsible for:

- Electron main process.
- Renderer process.
- IPC communication.
- Preload scripts.
- Radial menu rendering.
- Menu item positioning.
- Menu geometry.
- Mouse tracking.
- Gesture recognition.
- Global keyboard shortcuts.
- Mouse button triggers.
- Menu navigation.
- Nested menus.
- Menu editor.
- Action execution.
- Icon loading.
- Theme loading.
- Animation.
- Configuration storage.
- Settings persistence.
- System tray.
- Windows integration.
- Application startup.
- Multi-monitor behavior.
- DPI scaling.
- Application packaging.

For every major component, document:

- Existing implementation.
- Relevant source file paths.
- Public interfaces.
- Dependencies.
- Strengths.
- Limitations.
- Windows compatibility.
- Performance considerations.
- Recommended changes.
- Risks associated with modification.

Classify each component as:

- KEEP: Preserve existing implementation.
- EXTEND: Add functionality without replacing the component.
- REFACTOR: Improve implementation while preserving behavior.
- REPLACE: Replace only when justified by evidence.
- REMOVE: Remove only when unnecessary and approved.

Generate KANDO_CODEBASE_AUDIT.md.

Do not invent source paths or architectural details. Verify them directly from the cloned repository.

---

## 06. PHASE 2 — MICROSOFT EDGE PROFILE LAUNCHER

Implement a dedicated Microsoft Edge Profile action as the highest-priority custom feature.

Integrate this action into Kando's existing action system rather than building a separate launcher outside the application.

Suggested action identifier:

EDGE_PROFILE

Follow the actual naming conventions of the existing codebase.

### Profile discovery

Automatically discover Microsoft Edge installations.

Support:

- Standard installation paths.
- User-level installations.
- System-level installations.
- Registry-based discovery where appropriate.
- Manual executable selection.
- Optional custom user-data directories.

Read existing browser profile metadata from:

%LOCALAPPDATA%\Microsoft\Edge\User Data\Local State

Use profile.info_cache where available.

Retrieve only the metadata required for profile selection:

- Display name.
- Internal profile directory.
- Available profile icon metadata.
- Profile existence.
- Browser installation information.

Do not access cookies, passwords, tokens, browsing history, or authentication databases.

Do not modify Edge profile data.

### Action editor

Add a dedicated Microsoft Edge Profile action to the graphical menu editor.

The editor must provide:

- Menu item name.
- Edge profile dropdown.
- Refresh profiles button.
- Website URL.
- Optional multiple URLs.
- Open in new window.
- Open in existing profile session when supported.
- Optional maximized launch.
- Custom icon.
- Custom color.
- Tooltip.
- Test Launch button.
- Read-only command preview.

The user must not be required to manually enter command-line arguments.

Example launch:

msedge.exe --profile-directory="Profile 1" --new-window "https://example.com"

Use secure process spawning with separate arguments.

Do not concatenate untrusted input into shell commands.

Validate URL schemes and profile identifiers.

Never silently open the default profile if the configured profile is unavailable.

Provide meaningful diagnostics if Edge policies or browser behavior prevent the expected profile from opening.

### Mandatory workflow

The user must be able to:

1. Open Settings.
2. Create a new menu item.
3. Select Microsoft Edge Profile as its action type.
4. Choose an existing Edge profile.
5. Enter any valid website URL.
6. Select an icon and color.
7. Test the action.
8. Save the item.
9. Immediately use it from the radial menu.

No source-code changes, manual JSON editing, or application rebuilds may be required.

### Acceptance scenarios

- Same website opened using two different profiles.
- Different websites opened using the same profile.
- Correct profile selected when Edge is closed.
- Correct profile selected when Edge is already running.
- Multiple Edge profiles already open.
- Missing or deleted profile.
- Renamed profile.
- Missing Edge executable.
- Invalid URL.
- Multiple URLs configured in one action.
- Configuration persists after restart.

---

## 07. PHASE 3 — LIQUID GLASS DESIGN SYSTEM

Create an enhanced visual identity inspired by:

- Kando's existing radial menu themes.
- Apple Liquid Glass visual principles.
- Windows 11 Fluent Design.
- Frosted glass desktop overlays.
- Modern premium productivity applications.

Do not copy proprietary assets or claim to reproduce Apple's proprietary rendering technology.

The objective is a visually similar glass-inspired experience using supported rendering technologies.

### Visual characteristics

- Transparent floating radial menu.
- Frosted glass surfaces.
- Soft background blur.
- Thin translucent borders.
- Subtle specular highlights.
- Controlled light reflection.
- Soft shadows.
- Rounded floating menu items.
- Smooth spring-like transitions.
- Clear hover states.
- Elegant center navigation button.
- Minimal visual clutter.

Preserve Kando's existing menu geometry and interaction behavior wherever possible.

### Rendering strategy

Investigate and compare:

- Existing Kando theme capabilities.
- CSS transparency.
- CSS backdrop-filter.
- Electron transparent BrowserWindow.
- Chromium compositor behavior.
- Windows DWM composition.
- Supported Windows backdrop materials.
- Native Windows blur integration where technically appropriate.

Distinguish between:

- Blur of elements inside the renderer.
- Actual blur of desktop content behind the application window.
- Simulated translucent glass.

Do not assume that CSS backdrop-filter can blur external desktop applications.

Create a small proof of concept before implementing native Windows composition changes.

Avoid undocumented or unstable Windows APIs unless explicitly justified and isolated behind a fallback mechanism.

### Rendering modes

Implement three selectable modes:

**Native Glass**

Use supported Windows desktop composition effects where technically feasible.

**Simulated Glass**

Use transparent surfaces, highlights, gradients, and controlled opacity without requiring native desktop blur.

**Performance Mode**

Disable expensive blur, reflections, and unnecessary animations.

Automatically fall back to a supported mode if the preferred rendering method fails.

### Customizable theme properties

- Background opacity.
- Blur intensity.
- Glass tint.
- Border opacity.
- Border thickness.
- Reflection intensity.
- Shadow intensity.
- Menu radius.
- Item size.
- Icon size.
- Label size.
- Hover scale.
- Animation speed.
- Animation style.
- Accent color.
- Center button appearance.
- Selected item appearance.

Every ordinary visual property must be adjustable through Settings.

### Built-in themes

1. Kando Original
2. Liquid Glass Dark
3. Liquid Glass Light
4. Midnight Glass
5. Frosted Minimal
6. Fluent Acrylic-inspired
7. Performance Minimal
8. User Custom Theme

Preserve original upstream themes.

Store custom themes separately so upstream updates do not overwrite user-created themes.

### Accessibility

- Maintain readable contrast against bright and dark backgrounds.
- Provide reduced-motion settings.
- Support disabling transparency.
- Avoid excessive animation.
- Ensure menu labels remain readable.
- Support keyboard navigation where practical.

---

## 08. PHASE 4 — SETTINGS AND NO-CODE CUSTOMIZATION

Extend Kando's existing graphical menu editor.

Do not replace the entire editor unless the codebase audit demonstrates a substantial architectural limitation.

The Settings experience must allow the user to configure every normal workflow without programming.

### Menu management

- Create menus.
- Rename menus.
- Duplicate menus.
- Delete menus.
- Enable or disable menus.
- Assign global hotkeys.
- Assign supported mouse triggers.
- Reorder menus.
- Create nested submenus.
- Import and export menus.

### Menu item management

- Create items.
- Edit items.
- Duplicate items.
- Delete items.
- Drag and drop.
- Reorder positions.
- Change action types.
- Change icons.
- Change colors.
- Change labels.
- Configure URLs.
- Select browser profiles.
- Test individual actions.
- Preview changes.

### Settings navigation

Recommended categories:

- General
- Menu Editor
- Edge Profiles
- Hotkeys & Gestures
- Appearance
- Liquid Glass
- Icon Library
- Workspaces
- Startup & System Tray
- Backup & Restore
- Performance
- Diagnostics
- About

Integrate these categories into the existing interface in a way that preserves usability.

### Live preview

Provide a live radial menu preview.

Visual changes should appear immediately in the preview.

Support:

- Undo.
- Redo.
- Apply.
- Save.
- Cancel.
- Reset to default.

Do not require an application restart for ordinary menu changes.

### First-run onboarding

Provide a simple onboarding flow:

1. Discover Edge profiles.
2. Select preferred profiles.
3. Create the first website action.
4. Choose a global hotkey.
5. Choose a theme.
6. Preview the radial menu.
7. Finish setup.

Do not require the user to configure advanced features before using the application.

---

## 09. PHASE 5 — PERSONAL WORKFLOW OPTIMIZATION

Optimize the application for a user who works extensively with multiple browser profiles, e-commerce platforms, reporting dashboards, spreadsheets, and creator management tools.

Provide optional editable starter workspaces.

### E-commerce Workspace

- TikTok Seller Center.
- Shopee Seller Center.
- TikTok Affiliate Center.
- Kalodata.
- Campaign dashboards.

### Reporting Workspace

- Google Sheets.
- Microsoft Excel.
- Power BI.
- Affiliate Dashboard.
- OneDrive.
- Reporting folders.

### Creator Management Workspace

- Gmail.
- TikTok.
- Booking master sheets.
- Creator rate cards.
- Creator research tools.

### Personal Workspace

- Personal Edge profile.
- ChatGPT.
- Personal websites.
- Frequently used applications.

These are starter examples only.

Do not hardcode account information, profile directories, private URLs, or user-specific file paths.

### Workspace Launcher

Support an action that launches multiple configured websites or applications in sequence.

Each website may use a different Edge profile.

Allow configurable:

- Execution order.
- Delay between actions.
- Window launch preference.
- Optional maximized mode.
- Failure behavior.
- Cancellation.

Example:

A single Reporting Workspace button may open a dashboard in one Edge profile, Google Sheets in another Edge profile, and Excel as a desktop application.

### Quick access

Investigate optional support for:

- Favorite menu items.
- Recently used actions.
- Searchable menu items.
- Duplicate action shortcuts.
- Context-aware menus.
- Application-specific menus.

Keep advanced features optional and avoid cluttering the main radial menu.

---

## 10. PHASE 6 — WAITING FOR PROJECT A

Project A may not be available when the Kando fork is initialized.

While waiting:

- Complete the Kando baseline audit.
- Build the original Kando application.
- Implement the Edge Profile action.
- Extend the existing menu editor.
- Develop the Liquid Glass proof of concept.
- Implement core customization.
- Test the modified application.
- Document all changes.

Do not invent Project A's source code.

Do not claim that a comparison has been performed before receiving and inspecting the actual repository.

Maintain an independent, usable Kando-based version.

Once Project A becomes available, create an integration branch and begin the comparative audit.

---

## 11. PHASE 7 — TWO-CODEBASE COMPARATIVE AUDIT

After receiving Project A, inspect both repositories completely.

Build and run both applications independently where the environment permits.

Record exact versions and commit SHAs.

Compare actual implementations, not only feature descriptions.

### Architecture comparison

Evaluate:

- Technology stack.
- Module boundaries.
- Code quality.
- Dependency complexity.
- Action execution architecture.
- Configuration system.
- Settings architecture.
- Windows integration.
- Security model.
- Test coverage.
- Extensibility.
- Maintainability.
- Packaging.
- Upgrade strategy.
- Upstream compatibility.

### Feature comparison

Evaluate:

- Radial menu layout.
- Gesture recognition.
- Menu opening speed.
- Animation quality.
- Nested menus.
- Global shortcuts.
- Mouse triggers.
- Edge profile discovery.
- Browser launch reliability.
- Menu editor.
- Theme customization.
- Transparency.
- Desktop blur.
- System tray.
- Multi-monitor support.
- DPI awareness.
- Error handling.
- Configuration backup.
- Import/export.
- Workspace launching.

### Performance comparison

Use equivalent hardware and test conditions.

Measure:

- Cold application startup.
- Warm radial menu activation.
- Idle memory usage.
- Active memory usage.
- Idle CPU usage.
- Active CPU usage.
- Animation frame pacing.
- Action execution latency.
- Settings responsiveness.
- Resource usage after repeated activation.
- Installer size.
- Installed application size.

Do not fabricate benchmark results.

If Windows execution is unavailable, clearly mark runtime measurements as unverified and provide a reproducible Windows benchmark procedure.

---

## 12. WEIGHTED DECISION MATRIX

Score both codebases from 0 to 10 using verified evidence.

Use the following default weights:

- Core radial menu functionality: 15%.
- Edge Profile Launcher: 20%.
- Graphical Settings and customization: 15%.
- UI/UX and Liquid Glass potential: 15%.
- Performance and resource usage: 10%.
- Windows reliability: 10%.
- Maintainability and extensibility: 10%.
- Packaging and upgrade reliability: 5%.

Calculate the weighted total.

For every score, provide:

- Evidence.
- Relevant source files.
- Test results where available.
- Known limitations.
- Confidence level.

Unknown or untested capabilities must be marked as unverified rather than assigned arbitrary scores.

Do not automatically select a codebase based only on its total score.

A critical failure in browser profile isolation, configuration reliability, security, or Windows compatibility may disqualify a codebase.

Generate:

CODEBASE_COMPARISON.md

BENCHMARK_REPORT.md

ARCHITECTURE_DECISION_RECORD.md

---

## 13. PHASE 8 — SELECT THE FINAL BASE ARCHITECTURE

Evaluate three integration strategies.

### Strategy A — Kando-first

Use the Kando fork as the final application foundation.

Preserve:

- Existing radial menu engine.
- Gesture system.
- Menu navigation.
- Theme engine.
- Existing editor.
- Desktop integration.

Port or reimplement the strongest Project A features inside Kando's architecture.

This is the preferred starting hypothesis because Kando already provides mature radial menu functionality.

However, it must be validated by the comparative audit.

### Strategy B — Orbit-first

Use Project A as the final application foundation.

Port or reimplement selected Kando concepts, rendering algorithms, interaction behaviors, and visual features.

Choose this strategy only if Project A demonstrates substantial advantages in reliability, performance, Windows integration, or maintainability.

Do not attempt to directly import Electron renderer components into WPF.

### Strategy C — Hybrid architecture

Use one primary desktop application with carefully isolated native Windows components where justified.

For example, a Kando-based Electron application may use a small native helper for a Windows-specific feature that cannot be implemented reliably using the existing stack.

Avoid running two complete desktop applications in parallel.

Avoid maintaining two independent configuration systems.

Use hybrid architecture only when the measurable benefits outweigh the additional complexity.

### Decision requirements

Document:

- Selected strategy.
- Reasons for selection.
- Rejected alternatives.
- Expected benefits.
- Migration complexity.
- Security implications.
- License implications.
- Performance implications.
- Long-term maintenance costs.

The final application must have one coherent architecture, one primary Settings experience, and one authoritative configuration model.

---

## 14. PHASE 9 — FEATURE-LEVEL MERGE AND PORTING

Do not perform a blind Git merge between incompatible technology stacks.

Instead, create a feature integration matrix.

For each feature, document:

- Feature name.
- Project A implementation.
- Project B implementation.
- Selected implementation.
- Source file references.
- Required adaptation.
- Dependencies.
- Configuration changes.
- Test requirements.
- Integration risk.

Classify each feature:

- KEEP_KANDO
- KEEP_ORBIT
- PORT_TO_KANDO
- PORT_TO_ORBIT
- COMBINE_CONCEPTS
- REIMPLEMENT
- DEFER
- REMOVE

Recommended initial integration priorities:

1. Preserve the strongest radial menu engine.
2. Preserve reliable gesture navigation.
3. Integrate the strongest Edge profile discovery implementation.
4. Integrate the strongest browser launch implementation.
5. Preserve the strongest graphical menu editor.
6. Integrate Liquid Glass rendering.
7. Unify configuration persistence.
8. Integrate workspace launching.
9. Integrate backup and restore.
10. Optimize Windows performance.

Implement features incrementally.

After every integration:

- Build the application.
- Run relevant tests.
- Verify existing functionality.
- Check configuration compatibility.
- Check resource usage where possible.
- Commit changes separately.

Do not remove existing working functionality without documenting the reason.

---

## 15. UNIFIED CONFIGURATION SYSTEM

Maintain one versioned configuration schema.

Prefer extending the selected base application's existing configuration system instead of replacing it unnecessarily.

The unified schema must support:

- Menus.
- Menu items.
- Submenus.
- Action types.
- Edge profile references.
- Website URLs.
- Icons.
- Colors.
- Themes.
- Hotkeys.
- Mouse gestures.
- Workspace definitions.
- Application preferences.

Implement:

- Stable identifiers.
- Schema versioning.
- Atomic writes.
- Validation.
- Automatic backup.
- Configuration migration.
- Corruption recovery.
- Import/export.
- Missing-profile detection.
- Circular submenu detection.

Create migration utilities for both Project A and Project B configurations where practical.

Before migration:

- Create a backup.
- Preview expected changes.
- Validate imported actions.
- Report unsupported settings.

Do not silently discard existing user settings.

Do not automatically execute imported commands or scripts.

---

## 16. SECURITY AND PRIVACY

The application is a local productivity utility.

Do not introduce unnecessary cloud services, analytics, tracking, or authentication.

For Electron-based implementations:

- Enable context isolation.
- Disable Node integration in untrusted renderer contexts.
- Use narrowly scoped preload APIs.
- Validate IPC messages.
- Restrict privileged operations to trusted processes.
- Apply an appropriate Content Security Policy.
- Avoid loading arbitrary remote content into privileged application windows.
- Validate imported configuration.
- Avoid shell command injection.
- Validate executable paths and URL schemes.

For native Windows components:

- Use least-privilege execution.
- Avoid unnecessary administrator permissions.
- Release hooks and resources correctly.
- Validate process-launch parameters.

Do not read or export browser authentication data.

Do not store private website credentials.

Do not expose arbitrary local execution capabilities through an unsecured interface.

---

## 17. UPSTREAM COMPATIBILITY

Maintain the ability to receive relevant Kando upstream improvements.

Keep custom functionality isolated where practical.

Prefer extension points and modular additions over widespread modifications to unrelated core files.

Document all modified upstream components.

Maintain:

UPSTREAM_SYNC_GUIDE.md

When updating from upstream:

1. Create a backup branch.
2. Fetch upstream changes.
3. Inspect breaking changes.
4. Review dependency changes.
5. Resolve conflicts in an integration branch.
6. Run regression tests.
7. Verify custom Edge Profile actions.
8. Verify custom Liquid Glass themes.
9. Verify configuration migration.
10. Release only after validation.

Never automatically overwrite the user's stable version with an untested upstream update.

---

## 18. PERFORMANCE TARGETS

The final application should remain responsive as a background utility.

Initial engineering targets:

- Warm menu activation under 100 ms.
- Smooth animation near 60 FPS on supported hardware.
- Idle CPU generally below 1%.
- No continuous unnecessary polling.
- No significant memory growth after repeated menu activation.
- Minimal delay between action selection and process launch.
- Responsive Settings even with many menu items.

Measure memory usage against the original Kando baseline and Project A.

Do not impose unrealistic memory targets that conflict with the selected runtime.

Provide a Performance Mode for users who prefer lower resource consumption.

Cache icons, themes, and browser profile metadata.

Avoid scanning browser profiles every time the radial menu opens.

Profile expensive blur effects and animations.

---

## 19. WINDOWS INTEGRATION

Support Windows 11 x64 as the primary platform.

Maintain Windows 10 compatibility where supported by the selected framework.

Required functionality:

- System tray.
- Single-instance enforcement.
- Optional startup with Windows.
- Global hotkeys.
- Supported mouse triggers.
- Multiple monitors.
- Mixed-DPI displays.
- Correct cursor positioning.
- Transparent overlay behavior.
- Fullscreen application compatibility where practical.
- Graceful shutdown.
- Clean release of keyboard and mouse hooks.
- Shortcut conflict detection.

Provide an installer and a portable version.

Do not require administrator permissions for normal operation.

Do not silently install additional background services.

---

## 20. TESTING AND REGRESSION REQUIREMENTS

Create automated tests for:

- Radial layout calculations.
- Configuration validation.
- Profile discovery.
- Profile mapping.
- Process argument construction.
- URL validation.
- Missing profiles.
- Menu item persistence.
- Theme persistence.
- Submenu navigation.
- Configuration migration.
- Workspace action sequences.

Create Windows integration tests or reproducible manual test procedures for:

- Global hotkeys.
- Mouse gestures.
- Edge profile launching.
- Multi-monitor behavior.
- DPI scaling.
- Transparency.
- Native or simulated blur.
- System tray.
- Startup registration.
- Installer behavior.
- Uninstaller behavior.
- Application upgrades.

Preserve existing Kando tests where relevant.

Do not claim complete verification if only static analysis or compilation has been performed.

---

## 21. RELEASE ROADMAP

### V0.1 — Kando Baseline

- Complete fork.
- Verified source audit.
- Original baseline build.
- Development environment documentation.

### V0.2 — Edge Edition

- Dedicated Edge Profile action.
- Automatic profile discovery.
- Profile dropdown.
- Website configuration.
- Test Launch.
- Persistent menu settings.

### V0.3 — Glass Edition

- Liquid Glass proof of concept.
- Glass themes.
- Appearance controls.
- Performance Mode.
- Rendering fallbacks.

### V0.4 — Personal Workspace Edition

- Enhanced Settings.
- Multiple workspaces.
- Workspace launcher.
- Personalized starter menus.
- Backup and restore.

### V0.5 — Comparative Audit

- Project A source inspection.
- Project B source inspection.
- Feature comparison.
- Performance comparison.
- Final architecture decision.

### V0.6 — Fusion Integration

- Feature-level porting.
- Unified configuration.
- Unified Settings.
- Regression testing.
- Performance optimization.

### V1.0 — Stable Release

- Production-ready Windows application.
- Installer.
- Portable ZIP.
- Complete documentation.
- Tested core workflows.
- Stable configuration migration.
- Release notes.

Do not wait for Project A before delivering V0.2 or V0.3.

Each intermediate version must remain independently usable.

---

## 22. REQUIRED DOCUMENTATION

Maintain:

- README.md
- MASTER_PLAN_V2.md
- KANDO_CODEBASE_AUDIT.md
- PROJECT_A_AUDIT.md
- CODEBASE_COMPARISON.md
- ARCHITECTURE_DECISION_RECORD.md
- FEATURE_INTEGRATION_MATRIX.md
- CONFIG_SCHEMA.md
- CONFIG_MIGRATION_GUIDE.md
- LIQUID_GLASS_DESIGN_SYSTEM.md
- EDGE_PROFILE_LAUNCHER.md
- BENCHMARK_REPORT.md
- SECURITY_REVIEW.md
- TEST_PLAN.md
- UPSTREAM_SYNC_GUIDE.md
- THIRD_PARTY_NOTICES.md
- CHANGELOG.md
- RELEASE_NOTES.md
- DEVELOPMENT_STATUS.md

DEVELOPMENT_STATUS.md must clearly identify:

- Completed features.
- In-progress features.
- Pending features.
- Known bugs.
- Unverified functionality.
- Current branch.
- Current version.
- Latest successful build.
- Next development priorities.

---

## 23. OPEN-SOURCE LICENSE COMPLIANCE

Inspect the actual license of Kando at the selected upstream commit.

Inspect the licenses of all reused source code and dependencies.

Preserve all legally required copyright notices and attribution.

Do not remove upstream license files.

Do not assume that changing the product name eliminates upstream licensing obligations.

If a component introduces incompatible licensing requirements, document the conflict and select a compliant alternative.

Respect applicable trademark restrictions.

Use Orbit Fusion as the custom product identity while accurately acknowledging its relationship to Kando.

---

## 24. FINAL ACCEPTANCE CRITERIA

The final product is complete only when:

- The application runs as a real Windows desktop utility.
- The radial menu opens quickly at the mouse cursor.
- Existing reliable Kando interactions are preserved or improved.
- The user can select existing Microsoft Edge profiles through Settings.
- Every Edge action opens the configured website in the intended profile under supported browser conditions.
- Multiple buttons can use different profiles.
- Multiple buttons can use the same profile with different websites.
- Users can add and customize menu items without programming.
- Liquid Glass-inspired themes are available.
- Glass effects can be customized or disabled.
- Configuration survives application restarts and updates.
- System tray and global hotkeys work correctly.
- Multi-monitor behavior is verified.
- The application has a coherent architecture.
- Security and license obligations are documented.
- Installer and portable packages are available.
- Known limitations are explicitly documented.

---

## 25. EXECUTION INSTRUCTIONS

Begin immediately with Phase 0.

First inspect and fork Kando.

Do not merely return another theoretical plan.

Produce a working baseline, then implement the dedicated Edge Profile Launcher.

After the Edge Profile feature works, develop the Liquid Glass visual system and graphical customization.

Maintain a usable application throughout development.

When Project A is provided, perform the complete comparative audit before choosing the final architecture.

Do not automatically discard either project.

Do not preserve inferior implementations merely because they were developed earlier.

Select the strongest components based on verified functionality, usability, performance, maintainability, and the user's requirements.

The final result must feel like one professionally designed application, not two separate projects stitched together.

The user should be able to install Orbit Fusion, configure their own Edge profiles and websites, customize the entire radial menu, and use it daily without touching source code.

Prioritize actual implementation, reliable testing, and incremental delivery over excessive planning.

The ultimate objective is:

**Kando's mature interaction experience + Orbit Workspace's personalized functionality + a customizable Liquid Glass interface + a unified no-code Settings system.**