/* campus-gta.js: KAIST RPG의 차량, 주먹 다툼, 수배 모듈(vehicles, combat, wanted, fleet-*, shuttle-job)을 이 학교 지도에서 돌리기 위한 연결부(시립대 RPG uos-gta.js에서 옮김).
   KAIST 판은 지면 메시와 도로 측량 자료(campus-roads.js 등)로 K.roadAt, K.walkHeightAt 를 만든다. 여기서는 campus.json 길 선과 고도 격자로 같은 꼴을 흉내 낸다.
   - K.walkHeightAt(x,z): 지형 높이
   - K.roadAt(x,z): {type(highway), surfaceY, bridge, waterCrossing} 또는 null. 길 중심선에서 폭의 절반 안이면 그 길
   - 물(K.waterAt 등)은 아직 없음(분수대는 걸어서 지나간다)
   - K.createShuttleRoute: campus-traffic.js 의 olev 노선과 STOPS 정류장
   이 파일은 world.js 다음, player.js 앞에 둔다(onBuilt 순서). */
(function () {
  "use strict";
  const K = window.KRPG;
  const WIDTH = { motorway: 14, trunk: 12, primary: 11, secondary: 9, tertiary: 8, residential: 6.5, unclassified: 6, service: 5, living_street: 5, pedestrian: 5, footway: 2.4, path: 1.8, cycleway: 2.2, steps: 2.2, track: 3 };
  const DRIVE = new Set(["motorway", "trunk", "primary", "secondary", "tertiary", "residential", "unclassified", "service", "living_street"]);

  K.onBuilt(function () {
    const D = K.D;
    K.walkHeightAt = (x, z) => K.hAt(x, z);
    K.waterAt = () => null; K.waterIslandAt = () => null; K.accessibleWaterIslands = new Set(); K.waterBodies = [];
    for (const B of K.buildings) { B.holes = B.holes || []; B.floors = B.floors || B.b.fl; }

    // 길 선분 격자(20m 칸)
    const CELL = 20, grid = new Map(), key = (i, j) => i * 100003 + j;
    for (const r of D.r) {
      const w = WIDTH[r.t]; if (!w || r.tu) continue;
      const half = w / 2 + (DRIVE.has(r.t) ? .6 : .2), rank = DRIVE.has(r.t) ? 2 : r.t === "pedestrian" ? 1 : 0;
      for (let i = 1; i < r.p.length; i++) {
        const a = r.p[i - 1], b = r.p[i], seg = { a, b, half, type: r.t, rank };
        const x0 = Math.floor((Math.min(a[0], b[0]) - half) / CELL), x1 = Math.floor((Math.max(a[0], b[0]) + half) / CELL);
        const z0 = Math.floor((Math.min(a[1], b[1]) - half) / CELL), z1 = Math.floor((Math.max(a[1], b[1]) + half) / CELL);
        for (let gx = x0; gx <= x1; gx++) for (let gz = z0; gz <= z1; gz++) { const k = key(gx, gz); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(seg); }
      }
    }
    K.roadAt = (x, z) => {
      const list = grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))); if (!list) return null;
      let best = null, bestRank = -1, bestD = Infinity;
      for (const s of list) {
        const dx = s.b[0] - s.a[0], dz = s.b[1] - s.a[1], l2 = dx * dx + dz * dz || 1;
        const t = Math.max(0, Math.min(1, ((x - s.a[0]) * dx + (z - s.a[1]) * dz) / l2));
        const d = Math.hypot(s.a[0] + dx * t - x, s.a[1] + dz * t - z);
        if (d > s.half) continue;
        if (s.rank > bestRank || (s.rank === bestRank && d < bestD)) { best = s; bestRank = s.rank; bestD = d; }
      }
      return best ? { type: best.type, surfaceY: K.hAt(x, z), bridge: false, waterCrossing: false } : null;
    };
  });

  /* 셔틀: campus-traffic.js 의 olev 노선(박물관 쪽 고리, 캠퍼스 가운데 길, 북쪽 고리를 잇는 아령 모양)을 돌고,
     정류장은 건물 이름이나 좌표로 찾는다. [id, 이름, 영어, 건물 이름, 좌표, 길에서 떨어진 거리] */
  const STOPS = [
    ["museum", "박물관", "Museum", "목포대학교박물관", null, 3.5],
    ["lawn", "잔디 광장", "The Lawn", null, [-140, 15], 3.5],
    ["mid", "가운데 강의동", "Central Halls", null, [-75, -150], 3.5],
    ["eng", "공과대학 3호관", "Engineering Bldg 3", "공과대학 3호관(B20)", null, 3.5],
    ["human", "생활과학대학", "Human Ecology", "생활과학대학", null, 3.5]
  ];
  K.createShuttleRoute = (roads, makeRoute) => {
    const route = makeRoute("olev", roads, window.CampusTraffic.olev);
    const stops = STOPS.map(([id, name, en, b, c, setback]) => {
      const B = b && K.buildings.find(B => B.b.n === b), [x, z] = B ? B.c : c;
      const s = route.nearest(x, z), lane = route.at(s), before = route.at(s - 2), after = route.at(s + 2);
      const dx = after.x - before.x, dz = after.z - before.z, length = Math.hypot(dx, dz) || 1;
      return { id, name, en, s, x: lane.x - setback * dz / length, z: lane.z + setback * dx / length };
    }).sort((a, b) => a.s - b.s);
    // 가까이 붙은 정류장은 하나만(셔틀이 너무 자주 서지 않게)
    route.stops = stops.filter((st, i) => i === 0 || st.s - stops[i - 1].s > 60);
    return route;
  };
})();
