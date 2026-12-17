import {readFileSync} from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AMC_COLOR_PAIRS, contrastRatio, passesWcagAA } from '@/utils/contrast';

describe('WCAG 2.x AA Contrast Verification — AMC Sky Blue', () => {
  it('computes accurate WCAG contrast ratios for Sky Blue AMC tokens', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
    expect(contrastRatio('#0C4A6E', '#FFFFFF')).toBeGreaterThan(9);
    expect(contrastRatio('#082F49', '#38BDF8')).toBeGreaterThan(6);
    expect(contrastRatio('#082F49', '#7DD3FC')).toBeGreaterThan(8);
  });

  it('checks actual shipped theme tokens', () => {
    const css=readFileSync('src/styles/global.css','utf8').toLowerCase();
    for(const pair of AMC_COLOR_PAIRS){
      for(const value of [pair.fg,pair.bg]) expect(css).toContain(value==='#ffffff'?'#fff':value);
    }
  });

  it('verifies every shipped AMC text/background color pair meets WCAG AA (>= 4.5:1 normal, >= 3.0:1 large)', () => {
    for (const pair of AMC_COLOR_PAIRS) {
      const ok = passesWcagAA(pair.fg, pair.bg, pair.isLargeText ?? false);
      const ratio = contrastRatio(pair.fg, pair.bg);
      expect(ok, `${pair.label} (${pair.fg} on ${pair.bg}) failed with ${ratio.toFixed(2)}:1`).toBe(true);
    }
  });
});
