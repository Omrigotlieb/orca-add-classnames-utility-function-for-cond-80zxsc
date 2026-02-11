import { describe, it, expect } from 'vitest';
import { classNames } from './classnames';

describe('classNames', () => {
  describe('string arguments', () => {
    it('should return a single string', () => {
      expect(classNames('foo')).toBe('foo');
    });

    it('should join multiple strings with spaces', () => {
      expect(classNames('foo', 'bar')).toBe('foo bar');
    });

    it('should ignore empty strings', () => {
      expect(classNames('foo', '', 'bar')).toBe('foo bar');
    });

    it('should handle only empty strings', () => {
      expect(classNames('', '')).toBe('');
    });
  });

  describe('object arguments', () => {
    it('should include keys with truthy values', () => {
      expect(classNames({ foo: true, bar: false })).toBe('foo');
    });

    it('should handle multiple truthy keys', () => {
      expect(classNames({ foo: true, bar: true, baz: true })).toBe('foo bar baz');
    });

    it('should handle mixed truthy and falsy values', () => {
      expect(classNames({ foo: true, bar: false, baz: true, qux: 0 })).toBe('foo baz');
    });

    it('should ignore keys with null or undefined values', () => {
      expect(classNames({ foo: true, bar: null, baz: undefined })).toBe('foo');
    });

    it('should handle empty objects', () => {
      expect(classNames({})).toBe('');
    });

    it('should handle objects with all falsy values', () => {
      expect(classNames({ foo: false, bar: 0, baz: null })).toBe('');
    });
  });

  describe('array arguments', () => {
    it('should handle arrays of strings', () => {
      expect(classNames(['foo', 'bar'])).toBe('foo bar');
    });

    it('should handle arrays with mixed types', () => {
      expect(classNames(['foo', { bar: true, baz: false }])).toBe('foo bar');
    });

    it('should filter out falsy values in arrays', () => {
      expect(classNames(['foo', false, 'bar', null, undefined, ''])).toBe('foo bar');
    });

    it('should handle empty arrays', () => {
      expect(classNames([])).toBe('');
    });

    it('should handle nested arrays', () => {
      expect(classNames(['foo', ['bar', 'baz']])).toBe('foo bar baz');
    });

    it('should handle deeply nested arrays', () => {
      expect(classNames(['foo', ['bar', ['baz', 'qux']]])).toBe('foo bar baz qux');
    });

    it('should handle nested arrays with objects', () => {
      expect(classNames(['foo', [{ bar: true, baz: false }, 'qux']])).toBe('foo bar qux');
    });
  });

  describe('mixed arguments', () => {
    it('should handle strings and objects together', () => {
      expect(classNames('foo', { bar: true, baz: false })).toBe('foo bar');
    });

    it('should handle strings, objects, and arrays together', () => {
      expect(classNames('foo', { bar: true }, ['baz', 'qux'])).toBe('foo bar baz qux');
    });

    it('should handle complex mixed arguments', () => {
      expect(
        classNames(
          'foo',
          { bar: true, baz: false },
          ['qux', { quux: true }],
          '',
          { corge: false },
          ['grault', ['garply', { waldo: true }]]
        )
      ).toBe('foo bar qux quux grault garply waldo');
    });
  });

  describe('falsy values', () => {
    it('should ignore null', () => {
      expect(classNames(null)).toBe('');
    });

    it('should ignore undefined', () => {
      expect(classNames(undefined)).toBe('');
    });

    it('should ignore false', () => {
      expect(classNames(false)).toBe('');
    });

    it('should ignore 0', () => {
      expect(classNames(0)).toBe('');
    });

    it('should handle NaN', () => {
      expect(classNames(NaN)).toBe('');
    });

    it('should handle mix of falsy values', () => {
      expect(classNames(null, undefined, false, 0, NaN, '')).toBe('');
    });

    it('should handle falsy values mixed with truthy', () => {
      expect(classNames('foo', null, 'bar', undefined, false, 0)).toBe('foo bar');
    });
  });

  describe('edge cases', () => {
    it('should handle no arguments', () => {
      expect(classNames()).toBe('');
    });

    it('should handle numbers as strings', () => {
      expect(classNames('1', '2', '3')).toBe('1 2 3');
    });

    it('should convert number primitives to strings', () => {
      expect(classNames(1, 2, 3)).toBe('1 2 3');
      expect(classNames('foo', 42, 'bar')).toBe('foo 42 bar');
      expect(classNames(0)).toBe('');  // 0 is falsy
      expect(classNames(123)).toBe('123');
    });

    it('should trim extra whitespace', () => {
      expect(classNames('  foo  ', '  bar  ')).toBe('foo bar');
    });

    it('should handle very long class lists', () => {
      const classes = Array(100).fill('class');
      expect(classNames(...classes).split(' ').length).toBe(100);
    });

    it('should handle duplicate class names', () => {
      expect(classNames('foo', 'foo', 'bar')).toBe('foo foo bar');
    });

    it('should handle special characters in class names', () => {
      expect(classNames('foo-bar', 'baz_qux', 'test:hover')).toBe('foo-bar baz_qux test:hover');
    });

    it('should handle objects with numeric keys', () => {
      expect(classNames({ '1': true, '2': false, '3': true })).toBe('1 3');
    });
  });

  describe('conditional rendering patterns', () => {
    it('should support common conditional pattern', () => {
      const isActive = true;
      const isDisabled = false;
      expect(classNames('btn', { active: isActive, disabled: isDisabled })).toBe('btn active');
    });

    it('should support ternary in arrays', () => {
      const condition = true;
      expect(classNames('base', [condition && 'conditional'])).toBe('base conditional');
    });

    it('should handle undefined from failed conditionals', () => {
      const condition = false;
      expect(classNames('base', condition && 'conditional')).toBe('base');
    });
  });
});
