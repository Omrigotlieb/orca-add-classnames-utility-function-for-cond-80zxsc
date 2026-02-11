import { describe, it, expect } from 'vitest';
import { classNames } from './index';

describe('lib/index exports', () => {
  it('should export classNames function from main entry point', () => {
    expect(typeof classNames).toBe('function');
  });

  it('should work correctly when imported from main entry', () => {
    expect(classNames('foo', 'bar')).toBe('foo bar');
    expect(classNames({ active: true, disabled: false })).toBe('active');
  });
});
