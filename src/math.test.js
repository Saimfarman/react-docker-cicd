import { describe, it, expect } from 'vitest';
import { add } from './math';

describe('Addition function', () => {
  it('adds two numbers correctly', () => {
    expect(add(2, 3)).toBe(10);
  });

  it('handles zero correctly', () => {
    expect(add(0, 5)).toBe(5);
  });
});
