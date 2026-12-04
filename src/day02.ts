const input = 'bvboobvrobrovvvyvrorovrobrooyvvyboorbybbyrrorvoorobboryorbyrvvvbovvboovvrobrovooyrvbvboorrvvyybvvrobyroyrrvvvorobororrrobvyovobyryrroovvorobooyororoyoooryrbvobroyyoovorrbroryryoyvbvoryvvovvoovoryooorbvorryoovvvovoooyoyrvoyybvoboooorrrbrborrrrroyoooryvorryyvrvrovvvorovorvorrrrroyroyobvvvobryyovyyrrbyrbyorrrooyryyoovobbrrooovorovvbbbrrboovybvyoyrrorobobvrbvoorroyoorrvrrrvrvrooroorvvrobvvoobvvoovyvyyorrobvrovyroovovovrorvvorbvovbrovvrorovoryvvoorvovrrovbvbbyvbrborrrborbvrbrorvovrrbrvrvrvoorbbvrobvobvoroorrooorbrovoobooybobvvbyyrvovvrvrvoovoroobrrrryovrooyrvvrryrvrrrovovoborvyvbooooooryroybryrovvyobrboboorvryyvbobvrrrooroovbybbvorobboooryobvorovroorrvroyobvvoovobooooroyoyovrboobovrvybyrroryoryyyooovvyoovrrroyovvobvobvrvbvbbvbvvroyboororooyrvvorrvyybyrorovyrvooorrovbovybboovrboovvvrvborrorvvrorobvrboybovvoobvvoovyryryyyorvrvovvbrvovbvybbvvvbrvvovvvorbbrorrryvrbooyybyoovrvbyvboovorvbborvoobvoovrrvrvrrbrvbbovryrbvvooovroorovroyborbrrorvyvrrbbrbvvrrvyobryovrbyvrrrooo'

const parsed = input.split('')

const ORDER = 'roygbv'
const INITIAL_WAYPOINT = 'r'

function dist(a: string, b: string) {
  const diff = (ORDER.indexOf(b) - ORDER.indexOf(a) + ORDER.length) % ORDER.length
  return diff === 0 ? ORDER.length : diff
}

const part1 = parsed
  .reduce(
    ([currWaypoint, currSteps], nextWaypoint) => [nextWaypoint, currSteps + dist(currWaypoint, nextWaypoint)],
    [INITIAL_WAYPOINT, 0]
  );

// TODO there must be a way to do this without mutating
let waypoints = parsed.reduce((prev, curr) => ({...prev, [curr]: (prev[curr] ?? 0) + 1}), {})
let currWaypoint = INITIAL_WAYPOINT
let part2 = 0
while (Object.keys(waypoints).length > 0) {
  const key = Object.keys(waypoints)
    .reduce((maxDist, currKey) => maxDist === null || dist(currWaypoint, currKey) > dist(currWaypoint, maxDist) ? currKey : maxDist, null)
  
  part2 += dist(currWaypoint, key) + (waypoints[key] - 1) * ORDER.length
  currWaypoint = key
  delete waypoints[currWaypoint]
}

console.log('Part 1:', part1)
console.log('Part 2:', part2)
