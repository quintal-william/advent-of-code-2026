import { sum } from "./lib/util";

const input = ""; // Add data here

const fromNumber = (button: string, prefix = "") => {
  const pattern = new RegExp(`^\\[${prefix}(\\d)\\]$`);
  const match = button.match(pattern)?.[1];
  return match ? Number(match) : null;
};

const buttons = input.split(" ").map<(input: number) => number>((button) => {
  const app = fromNumber(button);
  if (app !== null) return (input) => input * 10 + app;

  const mult = fromNumber(button, "\\*");
  if (mult !== null) return (input) => input * mult;

  const div = fromNumber(button, "\\/");
  if (div !== null) return (input) => Math.floor(input / div);

  const repl = button.match(/^\[(\d)->(\d)\]$/);
  if (repl !== null)
    return (input) => Number(input.toString().replaceAll(repl[1]!, repl[2]!));

  const oct = button === "[oct]";
  if (oct) return (input) => Number(input.toString(8));

  const bksp = button === "[bksp]";
  if (bksp) return (input) => Math.floor(input / 10);

  throw new Error("Unreachable");
});

const toKey = (num: number, depth: number) => `${num}~${depth}`;
const fromKey = (key: string) => Number(key.split("~")[0]);

function dfs(maxDepth: number, nums = new Set<string>(), num = 0, depth = 0) {
  nums.add(toKey(num, depth));
  if (depth !== maxDepth) {
    for (const button of buttons) {
      const nextNum = button(num);
      const nextDepth = depth + 1;
      const nextKey = toKey(nextNum, nextDepth);
      if (!nums.has(nextKey) && nextNum.toString().length <= 4)
        dfs(maxDepth, nums, nextNum, nextDepth);
    }
  }
  return nums;
}

function solve(maxDepth: number) {
  const nums = dfs(maxDepth);
  const values = Array.from(nums.values()).map(fromKey);
  const uniqueValues = Array.from(new Set(values).values());
  return sum(uniqueValues);
}

console.log("Part 1", solve(3));
console.log("Part 2", solve(12)); // TODO better solution is iterative deepening
