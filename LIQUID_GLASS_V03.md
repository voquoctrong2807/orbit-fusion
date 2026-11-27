<!-- SPDX-FileCopyrightText: OpenAI -->
<!-- SPDX-License-Identifier: MIT -->

# Orbit Fusion V0.3 Liquid Glass preview

Base: V0.2 Windows CI success at 78b088b4f556128a17b75ac46e85fd589df2f21a. Developed on feature/liquid-glass; do not merge before CI and Windows acceptance.

## Implementation

Kando discovers bundled theme directories and reads theme.json5, theme.css, and presets. The new orbit-liquid-glass theme extends the existing Default theme's geometry and state classes with translucent surfaces, reflective gradients, borders, shadows, hover transitions, and reduced-motion support. No changes to Edge actions, IPC, Windows overlay, or menu navigation.

Menu Themes exposes the existing scale, fade timing, animation, dark/light, and color controls. The dedicated non-executing preview updates opacity, reflection, and shadow from the same persisted theme color overrides. Preview geometry is illustrative and capped to fit the panel. Dark Glass, Light Glass, and Performance Glass presets are editable and resettable using existing Kando preset behavior. The Performance preset removes reflection/shadow and uses an opaque surface; disable animations separately for reduced motion.

## Rendering scope

This is simulated translucent glass; it does not blur desktop content behind the transparent Electron window. Native DWM blur requires a separate Windows proof of concept and should not be enabled across the fullscreen overlay. Existing Kando themes remain unchanged.

## Tests and acceptance

- Existing bundled-theme E2E now includes orbit-liquid-glass.
- New E2E checks selection, Light Glass preset, opacity control, persisted overrides, preview and reset.
- Existing Windows x64 and Checks workflows run on feature branches. CI results and Windows visual/runtime testing are pending until observed.
- Manually verify dark/light backgrounds, hover/submenus, high DPI, multiple screens, menu scale and disabled animations, then test Edge profile actions with Edge closed and already running. Compare memory and activation latency against V0.2. Do not claim native blur or Windows runtime verification from a packaged artifact alone.
