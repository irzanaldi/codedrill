Implement `myBind(fn, context, ...bound)` — a simplified `Function.prototype.bind`.

Return a new function that, when called, invokes `fn` with `this` set to `context` and arguments made of the **bound** arguments followed by the **call-time** arguments.

```js
function greet(greeting, name) { return greeting + ', ' + name + ' (' + this.lang + ')' }
const hi = myBind(greet, { lang: 'id' }, 'Halo')
hi('Irzan') // 'Halo, Irzan (id)'
```
