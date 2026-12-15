function maxArea(heights) {
  let lo = 0
  let hi = heights.length - 1
  let best = 0
  while (lo < hi) {
    const area = Math.min(heights[lo], heights[hi]) * (hi - lo)
    best = Math.max(best, area)
    if (heights[lo] < heights[hi]) lo++
    else hi--
  }
  return best
}
