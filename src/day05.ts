import { sum } from "./lib/util";

const input = ""; // Add data here

type Operation<TValue> = {
  from: (button: string) => TValue | null;
  exec: (value: TValue) => (input: number) => number;
};

const fromNumber = (button: string, prefix = "") => {
  const pattern = new RegExp(`^\\[${prefix}(\\d)\\]$`);
  const match = button.match(pattern)?.[1];
  return match ? Number(match) : null;
};

const operations = {
  app: {
    from: (button) => fromNumber(button),
    exec: (value) => (input) => input * 10 + value,
  } satisfies Operation<number>,
  mult: {
    from: (button) => fromNumber(button, "\\*"),
    exec: (value) => (input) => input * value,
  } satisfies Operation<number>,
  div: {
    from: (button) => fromNumber(button, "\\/"),
    exec: (value) => (input) => Math.floor(input / value),
  } satisfies Operation<number>,
  repl: {
    from: (button) => {
      const m = button.match(/^\[(\d)->(\d)\]$/);
      return m !== null ? { from: m[1]!, to: m[2]! } : m;
    },
    exec: (value) => (input) =>
      Number(input.toString().replaceAll(value.from, value.to)),
  } satisfies Operation<{ from: string; to: string }>,
  oct: {
    from: (button) => button === "[oct]" || null,
    exec: (_value) => (input) => Number(input.toString(8)),
  } satisfies Operation<boolean>,
  bksp: {
    from: (button) => button === "[bksp]" || null,
    exec: (_value) => (input) => Math.floor(input / 10),
  } satisfies Operation<boolean>,
};

const buttons = input.split(" ").map((button) => {
  const op =
    Object.values(operations)
      .map((operation) => {
        const value = operation.from(button);
        if (value !== null) return operation.exec(value as never);
        return null;
      })
      .find(Boolean) ?? null;
  if (!op)
    throw new Error(`Could not find operation that matches button ${button}`);

  return op;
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
console.log("Part 2", solve(12));
