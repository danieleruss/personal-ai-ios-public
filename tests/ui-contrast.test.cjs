const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');

function variables(selector) {
  const values = {};
  const pattern = selector === ':root' ? /:root\s*\{([^}]*)\}/g : /body\.dark\s*\{([^}]*)\}/g;
  for (const rule of css.matchAll(pattern)) {
    for (const declaration of rule[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+)(?:;|$)/g)) values[declaration[1]] = declaration[2].trim();
  }
  return values;
}

function resolve(color, palette) {
  if (color.startsWith('var(')) return resolve(palette[color.slice(4, -1)], palette);
  if (!/^#[a-f\d]{3}(?:[a-f\d]{3})?$/i.test(color || '')) throw new Error('Unsupported contrast color: ' + color);
  let value = color.slice(1);
  if (value.length === 3) value = [...value].map(digit => digit + digit).join('');
  return [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16) / 255);
}

function contrast(foreground, background, palette) {
  const luminance = color => resolve(color, palette).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + .05) / (values[1] + .05);
}

const foregroundPairs = [
  ['primary on canvas', '--ink', '--canvas'],
  ['primary on cards', '--ink', '--surface'],
  ['primary on inset fields', '--ink', '--surface-soft'],
  ['secondary on canvas', '--ink-soft', '--canvas'],
  ['secondary on cards', '--ink-soft', '--surface'],
  ['secondary on inset fields', '--ink-soft', '--surface-soft'],
  ['metadata and placeholders', '--muted', '--surface'],
  ['metadata on inset fields', '--muted', '--surface-soft'],
  ['assistant links', '--green', '--surface'],
  ['user message text', '--chat-user-ink', '--chat-user-bg'],
  ['user message time', '--chat-user-meta', '--chat-user-bg'],
  ['primary button labels', '--on-action', '--action'],
  ['hovered primary button labels', '--on-action', '--action-hover'],
  ['source and action chip labels', '--chip-ink', '--chip-bg'],
  ['warning labels', '--gold', '--gold-soft'],
  ['error labels', '--danger', '--danger-soft'],
  ['success labels', '--success', '--success-soft']
];

for (const mode of ['light', 'dark']) {
  test(`${mode} theme: text, message metadata, inputs and status labels meet WCAG AA`, () => {
    const palette = { ...variables(':root'), ...(mode === 'dark' ? variables('body.dark') : {}) };
    for (const [description, foreground, background] of foregroundPairs) {
      const ratio = contrast(`var(${foreground})`, `var(${background})`, palette);
      assert.ok(ratio >= 4.5, `${mode} ${description}: ${ratio.toFixed(2)}:1 must reach 4.5:1`);
    }
  });

  test(`${mode} theme: focus indicators and input borders stay distinct from their surfaces`, () => {
    const palette = { ...variables(':root'), ...(mode === 'dark' ? variables('body.dark') : {}) };
    for (const background of ['--surface', '--surface-soft', '--canvas']) {
      assert.ok(contrast('var(--focus-ring)', `var(${background})`, palette) >= 3, `${mode} focus ring on ${background}`);
    }
    assert.ok(contrast('var(--line-strong)', 'var(--surface)', palette) >= 3, `${mode} form control border`);
  });
}

test('inherited body text uses the active palette instead of leaking a light-only literal into dark mode', () => {
  const declarations = [...css.matchAll(/(?:^|\})\s*body\s*\{([^}]*)\}/g)].flatMap(rule => [...rule[1].matchAll(/(?:^|;)\s*color\s*:\s*([^;]+)/g)].map(declaration => declaration[1].trim()));
  const inheritedColor = declarations.at(-1);
  assert.ok(inheritedColor, 'body must provide an explicit readable text color');
  const dark = { ...variables(':root'), ...variables('body.dark') };
  assert.ok(contrast(inheritedColor, 'var(--surface)', dark) >= 4.5, 'assistant messages must inherit a readable foreground in dark mode');
});
