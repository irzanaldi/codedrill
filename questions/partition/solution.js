function partition(arr, predicate) {
  const pass = []
  const fail = []
  for (const x of arr) {
    if (predicate(x)) pass.push(x)
    else fail.push(x)
  }
  return [pass, fail]
}
