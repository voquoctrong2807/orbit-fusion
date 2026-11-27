# Liquid Glass design system — proposal and proof plan

**Status:** design direction only; no Liquid Glass theme or appearance controls are implemented yet.

## Principles

- Build on Kando's existing floating radial menu, theme tokens, transitions and item geometry. Preserve original themes and interaction behavior.
- Keep the overlay compact and transparent; use a restrained dark tint, thin reflective rim, subtle highlight and soft shadow on circular items and the center control.
- Initial mockup values (31% opacity, 73% reflection, 77 reference-unit menu radius, 26 reference-unit item radius) are starting points only. Convert to Kando's supported geometry and test spacing/contrast before exposing values.
- Maintain text/icon contrast on light and dark desktop backgrounds. Respect reduced-motion settings and provide a low-cost mode.

## Rendering modes to evaluate

1. **Simulated glass:** transparent Electron overlay, translucent surfaces, gradients, borders, highlights and shadows. CSS backdrop filtering only affects content rendered in the same compositing context; it must not be described as blurring other desktop applications.
2. **Native desktop material:** separately test supported Electron vibrancy/background material and Windows DWM behavior on actual Windows builds. Isolate platform calls behind the existing backend. Fall back to simulated glass on unsupported OS/builds or failed material setup.
3. **Performance mode:** reduced transparency and animation, no expensive blur/filter effects, minimal shadow layers.

## Controls after proof

Expose only parameters supported by the selected implementation: mode, dark/light tint, opacity, reflection, border, shadow, menu radius, item/icon/label sizing, hover scale, animation duration and reduced motion. Add live preview and reset-to-default. Keep user-created theme data outside upstream theme assets and test migration/update behavior.

## Acceptance evidence

Compare over light and dark windows on Windows 10/11, multiple monitors and mixed DPI. Inspect transparency, clipping, hit targets, submenu motion, readability, GPU/CPU and frame pacing. Record Windows build, Electron version, display layout and chosen rendering mode. No native blur, performance or compatibility claim is made before this testing.
