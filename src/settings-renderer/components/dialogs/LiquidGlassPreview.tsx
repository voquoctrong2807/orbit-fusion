// SPDX-FileCopyrightText: OpenAI
// SPDX-License-Identifier: MIT

import React from 'react';
import chroma from 'chroma-js';

import * as classes from './LiquidGlassPreview.module.scss';

type Props = {
  readonly colors: Record<string, string>;
  readonly onColorChange: (name: string, value: string) => void;
  readonly zoom: number;
  readonly animations: boolean;
  readonly duration: number;
};

const icons = ['public', 'folder', 'mail', 'settings', 'description', 'monitoring'];

/** A non-executing appearance preview using the selected theme's saved color values. */
export default function LiquidGlassPreview(props: Props) {
  const variables = Object.fromEntries(
    Object.entries(props.colors).map(([key, value]) => [`--orbit-${key}`, value])
  );
  variables['--orbit-preview-scale'] = String(Math.max(0.65, Math.min(1.15, props.zoom)));
  variables['--orbit-preview-duration'] = props.animations
    ? `${props.duration}ms`
    : '0ms';

  const opacity = (name: string) => Math.round(chroma(props.colors[name]).alpha() * 100);
  const changeOpacity = (name: string, value: number) => {
    props.onColorChange(
      name,
      chroma(props.colors[name])
        .alpha(value / 100)
        .css()
    );
  };

  return (
    <section aria-label="Liquid Glass appearance" className={classes.panel}>
      <h1>Liquid Glass live preview</h1>
      <div
        className={classes.stage}
        data-testid="orbit-glass-preview"
        style={variables as React.CSSProperties}>
        <div className={classes.sample}>
          <div className={classes.center}>
            <span className="material-symbols-rounded">blur_circular</span>
          </div>
          {icons.map((icon, index) => (
            <button
              key={icon}
              aria-label={`Preview ${icon}`}
              className={classes.orb}
              style={{
                left: `${50 + 36 * Math.sin((index * Math.PI) / 3)}%`,
                top: `${50 - 36 * Math.cos((index * Math.PI) / 3)}%`,
              }}
              type="button">
              <span className="material-symbols-rounded">{icon}</span>
            </button>
          ))}
        </div>
      </div>
      <label className={classes.control}>
        <span>Glass opacity: {opacity('background-color')}%</span>
        <input
          aria-label="Glass opacity"
          max={100}
          min={10}
          type="range"
          value={opacity('background-color')}
          onChange={(event) =>
            changeOpacity('background-color', Number(event.target.value))
          }
        />
      </label>
      <label className={classes.control}>
        <span>Reflection: {opacity('glass-reflection-color')}%</span>
        <input
          aria-label="Glass reflection"
          max={100}
          min={0}
          type="range"
          value={opacity('glass-reflection-color')}
          onChange={(event) =>
            changeOpacity('glass-reflection-color', Number(event.target.value))
          }
        />
      </label>
      <label className={classes.control}>
        <span>Shadow: {opacity('glass-shadow-color')}%</span>
        <input
          aria-label="Glass shadow"
          max={100}
          min={0}
          type="range"
          value={opacity('glass-shadow-color')}
          onChange={(event) =>
            changeOpacity('glass-shadow-color', Number(event.target.value))
          }
        />
      </label>
      <small>
        Simulated glass, not native desktop blur. Preview scale is limited to fit this
        panel. Use Menu Scale and animation settings above; presets and colors are saved
        through the existing theme system.
      </small>
    </section>
  );
}
