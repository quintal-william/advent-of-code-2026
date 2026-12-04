const input = `` // Add data here

const parsed = input
  .split('\n')
  .reduce((prev, curr) => ({...prev, [curr]: (prev[curr] ?? 0) + 1}), {} as Record<string, number>)

function solve(startIndex: number, endIndex?: number) {
  return Object.entries(parsed)
    .toSorted(([, a], [, b]) => b - a)
    .slice(startIndex, endIndex)
    .reduce((prev, [n,]) => prev * Number(n), 1)
}

console.log("Part 1:", solve(0, 3))
console.log("Part 2:", solve(-3))
