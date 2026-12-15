Implement `fizzBuzz(n)` that returns an array for the numbers `1..n`:

- multiples of 3 → `'Fizz'`
- multiples of 5 → `'Buzz'`
- multiples of both 3 and 5 → `'FizzBuzz'`
- otherwise → the number itself (as a number)

```js
fizzBuzz(5) // [1, 2, 'Fizz', 4, 'Buzz']
```

> Check the 15 case first — otherwise a multiple of 15 would match the 3 case and never become `'FizzBuzz'`.
