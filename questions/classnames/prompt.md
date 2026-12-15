Implement `classNames(...args)` — the `clsx`/`classnames` helper used in React.

Build a space-separated class string from the arguments:

- **Strings and numbers** are included as-is.
- **Falsy values** (`false`, `null`, `undefined`, `0`, `''`) are skipped.
- **Objects**: each key is included only when its value is truthy.
- **Arrays** are processed recursively.

```js
classNames('a', 'b')                          // 'a b'
classNames('a', false, null, 'b')             // 'a b'
classNames('a', { active: true, off: false }) // 'a active'
classNames(['a', ['b', { c: true }]])         // 'a b c'
```
