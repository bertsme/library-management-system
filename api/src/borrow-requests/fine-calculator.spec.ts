import { describe, expect, it } from 'vitest';
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  const dueDate = new Date('2026-01-10T12:00:00.000Z');

  it('returns no fine for an on-time return', () => {
    expect(calculateFine(dueDate, dueDate, 2)).toBe(0);
    expect(calculateFine(dueDate, new Date('2026-01-10T11:59:00.000Z'), 2)).toBe(0);
  });

  it('rounds a late partial day up to one day', () => {
    expect(calculateFine(dueDate, new Date('2026-01-10T12:01:00.000Z'), 2)).toBe(2);
  });
});
