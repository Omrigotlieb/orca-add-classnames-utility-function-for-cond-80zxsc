import { describe, it, expect } from 'vitest';
import { classNames } from './index';

describe('lib/utils/index exports', () => {
  it('should export classNames function from utils entry', () => {
    expect(typeof classNames).toBe('function');
  });

  it('should work correctly when imported from utils entry', () => {
    expect(classNames('foo', { bar: true })).toBe('foo bar');
    expect(classNames(['a', 'b', 'c'])).toBe('a b c');
  });
});
