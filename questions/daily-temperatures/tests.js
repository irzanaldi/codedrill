test('handles the classic example', () => {
  expect(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])).toEqual([1, 1, 4, 2, 1, 1, 0, 0])
})

test('strictly increasing waits one day each', () => {
  expect(dailyTemperatures([30, 40, 50, 60])).toEqual([1, 1, 1, 0])
})

test('short increasing run', () => {
  expect(dailyTemperatures([30, 60, 90])).toEqual([1, 1, 0])
})

test('all equal temperatures never warm up', () => {
  expect(dailyTemperatures([50, 50, 50])).toEqual([0, 0, 0])
}, { visible: false })
