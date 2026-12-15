Implement `createEmitter()` that returns an event emitter with three methods:

- `on(event, fn)` — subscribe a listener to an event.
- `emit(event, ...args)` — call every listener for that event with `args`.
- `off(event, fn)` — remove a specific listener.

```js
const bus = createEmitter()
const log = (msg) => console.log(msg)
bus.on('ping', log)
bus.emit('ping', 'hi') // log('hi')
bus.off('ping', log)
bus.emit('ping', 'hi') // nothing
```

Multiple listeners on the same event all fire, in subscription order.
