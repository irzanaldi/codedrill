Given an array `temperatures` of daily temperatures, return an array `answer` where `answer[i]` is the number of days you must wait after day `i` for a warmer temperature. If no warmer day exists, `answer[i]` is `0`.

```js
dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]) // [1, 1, 4, 2, 1, 1, 0, 0]
dailyTemperatures([30, 40, 50, 60])                  // [1, 1, 1, 0]
dailyTemperatures([30, 60, 90])                      // [1, 1, 0]
```

> Keep a stack of **indices** whose answer isn't settled yet, with temperatures decreasing down the stack. For each new day, pop every index colder than today and set its answer to the day gap; then push today. Each index is pushed and popped once → O(n).
