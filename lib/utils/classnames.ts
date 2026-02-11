/**
 * Type definition for acceptable class name values
 */
type ClassValue = string | number | boolean | null | undefined | ClassObject | ClassArray;

/**
 * Object where keys are class names and values determine inclusion
 */
interface ClassObject {
  [key: string]: any;
}

/**
 * Array of class values, including nested arrays
 */
interface ClassArray extends Array<ClassValue> {}

/**
 * Merges CSS class names conditionally.
 *
 * Similar to popular libraries like clsx and classnames, this utility
 * merges class names based on various input types:
 * - Strings are included as-is
 * - Objects include keys where values are truthy
 * - Arrays are recursively flattened and processed
 * - Falsy values (null, undefined, false, 0, NaN, '') are ignored
 *
 * @param {...ClassValue} inputs - Variable number of class name inputs
 * @returns {string} Space-separated string of class names
 *
 * @example
 * ```ts
 * classNames('foo', 'bar') // 'foo bar'
 * classNames('foo', { bar: true, baz: false }) // 'foo bar'
 * classNames(['foo', { bar: true }]) // 'foo bar'
 * classNames('foo', ['bar', ['baz']]) // 'foo bar baz'
 * ```
 */
export function classNames(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) {
      // Skip falsy values: null, undefined, false, 0, NaN, ''
      continue;
    }

    const inputType = typeof input;

    if (inputType === 'string') {
      // Handle string: trim and add if non-empty
      const trimmed = (input as string).trim();
      if (trimmed) {
        classes.push(trimmed);
      }
    } else if (inputType === 'number') {
      // Convert numbers to strings (except NaN which is already filtered)
      classes.push(String(input));
    } else if (Array.isArray(input)) {
      // Recursively handle arrays
      const nested = classNames(...input);
      if (nested) {
        classes.push(nested);
      }
    } else if (inputType === 'object') {
      // Handle objects: include keys with truthy values
      const obj = input as ClassObject;
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key]) {
          classes.push(key);
        }
      }
    }
  }

  return classes.join(' ');
}
