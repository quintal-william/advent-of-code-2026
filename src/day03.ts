const input = `` // Add data here

const parsed = input.split('\n').map((l) => l.split(''));

const p = (x: number, y: number) => parsed[y]?.[x] ?? 'n';

let part1 = 0;
let part2 = 0;
for (let y = 0; y < parsed.length - 1; y++) {
    for (let x = 0; x < (parsed[y]?.length ?? 1) - 1; x++) {
        if (p(x, y) !== '#') continue

        for (let dy = y + 1; dy < (parsed[x]?.length ?? 0); dy++) {
            const s = dy - y;
            
            for (let rot = 0; rot < s; rot++) {
                if (
                    p(x - rot, dy - rot) === '#' &&
                    p(x + s - rot, y + rot) === '#' && 
                    p(x + s - 2 * rot, y + s) === '#'
                ) {
                    if (rot === 0) part1++
                    part2++
                }

            }
        }
    }  
}

console.log("Part 1:", part1)
console.log("Part 2:", part2)
