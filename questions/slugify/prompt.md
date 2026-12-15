Implement `slugify(str)` that turns a string into a URL slug:

- lowercase everything,
- replace any run of non-alphanumeric characters with a single hyphen,
- no leading or trailing hyphens.

```js
slugify('Hello World')  // 'hello-world'
slugify('  Trim  Me  ') // 'trim-me'
slugify('Foo & Bar!!')  // 'foo-bar'
```
