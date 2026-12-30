import { describe, expect, it } from 'vitest';
import { applyTheme, DEFAULT_HUE, getSavedHue, hexToHue, hueToHex, loadSavedTheme, PRESET_THEMES } from './theme';

const accent = () => document.documentElement.style.getPropertyValue('--color-accent-primary');

describe('theme', () => {
  it.each([
    ['#ff0000', 0],
    ['#00ff00', 120],
    ['#0000ff', 240],
    ['#808080', 0],
  ])('reads the hue of %s', (hex, hue) => {
    expect(hexToHue(hex)).toBe(hue);
  });

  it.each(PRESET_THEMES)('keeps the $name hue through a hex round trip', ({ hue }) => {
    expect(Math.abs(hexToHue(hueToHex(hue)) - hue)).toBeLessThanOrEqual(1);
  });

  it('applies and remembers the chosen hue', () => {
    applyTheme(38);
    expect(accent()).toContain('38');
    expect(getSavedHue()).toBe(38);
  });

  it('uses the default hue when nothing is saved', () => {
    loadSavedTheme();
    expect(accent()).toContain(String(DEFAULT_HUE));
  });
});
