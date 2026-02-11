# classNames Utility

A lightweight utility for conditionally merging CSS class names, similar to popular libraries like `clsx` and `classnames`.

## Features

- ✅ Zero dependencies
- ✅ TypeScript support with full type definitions
- ✅ Supports strings, objects, arrays, and nested arrays
- ✅ Filters out falsy values automatically
- ✅ Production-ready with comprehensive test coverage
- ✅ Lightweight and performant

## Installation

```typescript
import { classNames } from './lib/utils/classnames';
```

## Usage

### String Arguments

```typescript
classNames('foo', 'bar'); // 'foo bar'
classNames('foo', '', 'bar'); // 'foo bar' (empty strings ignored)
```

### Object Arguments

```typescript
classNames({ foo: true, bar: false }); // 'foo'
classNames({ 'btn': true, 'btn-primary': isPrimary, 'btn-disabled': isDisabled });
```

### Array Arguments

```typescript
classNames(['foo', 'bar']); // 'foo bar'
classNames(['foo', ['bar', 'baz']]); // 'foo bar baz' (nested arrays supported)
```

### Mixed Arguments

```typescript
classNames('btn', { primary: true, disabled: false }, ['large', 'rounded']);
// 'btn primary large rounded'
```

### Conditional Rendering

```typescript
const Button = ({ primary, disabled }) => {
  const className = classNames(
    'btn',
    {
      'btn-primary': primary,
      'btn-disabled': disabled
    }
  );
  return <button className={className}>Click me</button>;
};
```

## API

### `classNames(...inputs: ClassValue[]): string`

Merges CSS class names conditionally based on input types:

- **Strings**: Included as-is (trimmed)
- **Objects**: Keys are included if their values are truthy
- **Arrays**: Recursively flattened and processed
- **Falsy values**: `null`, `undefined`, `false`, `0`, `NaN`, `''` are filtered out

**Parameters:**
- `inputs` - Variable number of class name values

**Returns:**
- Space-separated string of class names

## Type Definitions

```typescript
type ClassValue = string | number | boolean | null | undefined | ClassObject | ClassArray;

interface ClassObject {
  [key: string]: any;
}

interface ClassArray extends Array<ClassValue> {}
```

## Testing

Run tests:
```bash
npm test
```

Run with coverage:
```bash
npm run test:coverage
```

## Build

```bash
npm run build
```

## Type Checking

```bash
npm run typecheck
```

## License

MIT
