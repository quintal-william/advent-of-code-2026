const input = `` // Add data here

const parsed = input.split('\n').map(l => l.split(''));

function solve(barcode: string[], patternLength: number = 1) {
    const candidate = Array<string>(patternLength).fill('?')
    for (let i = 0; i < barcode.length; i++) {
        const b = barcode[i]!
        if (b === '?') continue;

        const pidx = i % candidate.length
        if (candidate[pidx] === '?') candidate[pidx] = b
        const p = candidate[pidx]

        if (b !== p) return solve(barcode, patternLength + 1);
    }
    return patternLength
}

const part1 = parsed.map((b) => solve(b)).reduce((p, c) => p + c, 0);
const part2 = solve(parsed.flat());

console.log("Part 1:", part1)
console.log("Part 2:", part2)
