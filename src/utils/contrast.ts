export interface ColorPairSpec {
  label: string;
  fg: string;
  bg: string;
  isLargeText?: boolean;
}

export function relativeLuminance(hex: string): number {
  const clean = hex.replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;

  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;

  const linearize = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));

  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function passesWcagAA(fg: string, bg: string, isLargeText = false): boolean {
  const threshold = isLargeText ? 3.0 : 4.5;
  return contrastRatio(fg, bg) >= threshold;
}

export const AMC_COLOR_PAIRS: ColorPairSpec[] = [
  { label: 'Day ink', fg: '#0a2344', bg: '#f5faff' },
  { label: 'Night ink', fg: '#f2f9ff', bg: '#071322' },
  { label: 'Day body', fg: '#334f70', bg: '#e2f3ff' },
  { label: 'Night body', fg: '#cddff1', bg: '#123a5a' },
  { label: 'Day secondary', fg: '#47617d', bg: '#e2f3ff' },
  { label: 'Night secondary', fg: '#acc4de', bg: '#123a5a' },
  { label: 'Day links', fg: '#0064af', bg: '#e2f3ff' },
  { label: 'Night links', fg: '#79d4ff', bg: '#123a5a' },
  { label: 'Day badge', fg: '#006954', bg: '#dffaf1' },
  { label: 'Night badge', fg: '#6df2c9', bg: '#0c393b' },
  { label: 'Primary CTA', fg: '#ffffff', bg: '#0074c8' },
  { label: 'Telegram CTA', fg: '#ffffff', bg: '#0069b9' }
];
