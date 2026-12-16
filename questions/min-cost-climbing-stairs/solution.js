function minCostClimbingStairs(cost) {
  let a = 0 // cost to reach stair i-2
  let b = 0 // cost to reach stair i-1
  for (let i = 2; i <= cost.length; i++) {
    const cur = Math.min(b + cost[i - 1], a + cost[i - 2])
    a = b
    b = cur
  }
  return b
}
