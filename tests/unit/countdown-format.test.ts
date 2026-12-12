import { describe, expect, it } from 'vitest';
import { computeCountdownParts } from '@/utils/countdown';

describe('Flash Sale 12.12 WIB Countdown Calculator (Milestone C)', () => {
  const targetIso = '2026-12-12T23:59:59+07:00';

  it('computes accurate days, hours, minutes, and seconds before WIB deadline', () => {
    const now = new Date('2026-12-12T11:49:29+07:00').getTime();
    const parts = computeCountdownParts(targetIso, now);

    expect(parts.isExpired).toBe(false);
    expect(parts.days).toBe('00');
    expect(parts.hours).toBe('12');
    expect(parts.minutes).toBe('10');
    expect(parts.seconds).toBe('30');
  });

  it('clamps to 00:00:00:00 and sets isExpired=true at or after deadline', () => {
    const after = new Date('2026-12-13T00:00:01+07:00').getTime();
    const parts = computeCountdownParts(targetIso, after);

    expect(parts.isExpired).toBe(true);
    expect(parts.days).toBe('00');
    expect(parts.hours).toBe('00');
    expect(parts.minutes).toBe('00');
    expect(parts.seconds).toBe('00');
  });
});
