// Fabrikplaner – Daten und Layout-Berechnung (läuft auch ohne Browser)
// Zeile: id | Name | Symbol | Farbe | Zeit | Menge | Zutaten
const DATA = {
'Rohstoffe & Zulieferung': `
iron-ore|Eisenerz|ore|#7fa6c4
copper-ore|Kupfererz|ore|#d98552
stone|Stein|ore|#c2ab78
coal|Kohle|ore|#4a4a4a
wood|Holz|plate|#a4713c
plastic-bar|Kunststoffstange|stick|#f0f0f0
sulfur|Schwefel|ore|#f0dc4e
battery|Batterie|box|#d8a04a
processing-unit|Prozessoreinheit|chip|#5b7bf0
electric-engine-unit|Elektromotoreinheit|engine|#c9705c
explosives|Sprengstoff|box|#d6533c`,
'Schmelzen': `
iron-plate|Eisenplatte|plate|#c9d3da|3.2|1|iron-ore:1
copper-plate|Kupferplatte|plate|#e58a55|3.2|1|copper-ore:1
steel-plate|Stahlträger|plate|#8f9ba6|16|1|iron-plate:5
stone-brick|Ziegelstein|brick|#b9a88a|3.2|1|stone:2`,
'Forschung': `
automation-science-pack|Forschung rot (Automatisierung)|flask|#e0433a|5|1|copper-plate:1 iron-gear-wheel:1
logistic-science-pack|Forschung grün (Logistik)|flask|#4fb848|6|1|inserter:1 transport-belt:1
military-science-pack|Forschung grau (Militär)|flask|#8b949e|10|2|piercing-rounds-magazine:1 grenade:1 stone-wall:2
chemical-science-pack|Forschung blau (Chemie)|flask|#43b7e8|24|2|engine-unit:2 advanced-circuit:3 sulfur:1
production-science-pack|Forschung violett (Produktion)|flask|#a658d6|21|3|electric-furnace:1 productivity-module:1 rail:30
utility-science-pack|Forschung gelb (Nutzen)|flask|#edc531|21|3|low-density-structure:3 processing-unit:2 flying-robot-frame:1`,
'Zwischenprodukte': `
iron-gear-wheel|Eisenzahnrad|gear|#aab6bf|0.5|1|iron-plate:2
copper-cable|Kupferkabel|coil|#ee8f4c|0.5|2|copper-plate:1
electronic-circuit|Schaltkreis grün (elektronisch)|chip|#54b84c|0.5|1|iron-plate:1 copper-cable:3
advanced-circuit|Schaltkreis rot (erweitert)|chip|#e2493e|6|1|electronic-circuit:2 plastic-bar:2 copper-cable:4
iron-stick|Eisenstange|stick|#b4c0c8|0.5|2|iron-plate:1
pipe|Rohr|pipe|#a9b4bb|0.5|1|iron-plate:1
engine-unit|Motoreinheit|engine|#a98f73|10|1|steel-plate:1 iron-gear-wheel:1 pipe:2
low-density-structure|Leichtbauteil|plate|#e8d9b0|15|1|steel-plate:2 copper-plate:20 plastic-bar:5
flying-robot-frame|Flugrobotergestell|bot|#cfd6db|20|1|electric-engine-unit:1 battery:2 steel-plate:1 electronic-circuit:3`,
'Logistik': `
transport-belt|Fließband|belt|#f0c63c|0.5|2|iron-plate:1 iron-gear-wheel:1
underground-belt|Unterirdisches Fließband|belt|#d9a92c|1|2|iron-plate:10 transport-belt:5
splitter|Teilerfließband|belt|#f5d874|1|1|electronic-circuit:5 iron-plate:5 transport-belt:4
fast-transport-belt|Schnelles Fließband|belt|#ea5a4c|0.5|1|iron-gear-wheel:5 transport-belt:1
fast-underground-belt|Schnelles unterirdisches Fließband|belt|#c9443a|2|2|iron-gear-wheel:40 underground-belt:2
fast-splitter|Schnelles Teilerfließband|belt|#f08a80|2|1|splitter:1 iron-gear-wheel:10 electronic-circuit:10
inserter|Greifarm|arm|#f0c63c|0.5|1|electronic-circuit:1 iron-gear-wheel:1 iron-plate:1
long-handed-inserter|Langer Greifarm|arm|#ea5a4c|0.5|1|iron-gear-wheel:1 iron-plate:1 inserter:1
fast-inserter|Schneller Greifarm|arm|#58a8ee|0.5|1|electronic-circuit:2 iron-plate:2 inserter:1
bulk-inserter|Massengreifarm|arm|#6cc95f|0.5|1|iron-gear-wheel:15 electronic-circuit:15 advanced-circuit:1 fast-inserter:1
small-electric-pole|Kleiner Strommast|pole|#b0814c|0.5|2|wood:1 copper-cable:2
medium-electric-pole|Mittlerer Strommast|pole|#c3ccd2|0.5|1|iron-stick:4 steel-plate:2 copper-cable:2
big-electric-pole|Großer Strommast|pole|#9facb5|0.5|1|iron-stick:8 steel-plate:5 copper-cable:4
substation|Umspannwerk|pole|#e0a050|0.5|1|steel-plate:10 advanced-circuit:5 copper-cable:6
pipe-to-ground|Unterirdisches Rohr|pipe|#8d99a1|0.5|2|pipe:10 iron-plate:5
iron-chest|Eisenkiste|box|#a9b4bb|0.5|1|iron-plate:8
steel-chest|Stahlkiste|box|#8f9ba6|0.5|1|steel-plate:8
storage-tank|Lagertank|box|#c9a36a|3|1|iron-plate:20 steel-plate:5
pump|Pumpe|engine|#7fa6c4|2|1|engine-unit:1 steel-plate:1 pipe:1
rail|Gleis|stick|#a8855f|0.5|2|stone:1 iron-stick:1 steel-plate:1
rail-signal|Zugsignal|pole|#7ccf6e|0.5|1|electronic-circuit:1 iron-plate:5
train-stop|Zughaltestelle|pole|#e0605a|0.5|1|electronic-circuit:5 iron-plate:6 iron-stick:6 steel-plate:3
locomotive|Lokomotive|engine|#d9534a|4|1|engine-unit:20 electronic-circuit:10 steel-plate:30
cargo-wagon|Güterwaggon|box|#c08b5a|1|1|iron-gear-wheel:10 iron-plate:20 steel-plate:20
passive-provider-chest|Passive Anbieterkiste|box|#e2493e|0.5|1|steel-chest:1 electronic-circuit:3 advanced-circuit:1
requester-chest|Anforderungskiste|box|#58a8ee|0.5|1|steel-chest:1 electronic-circuit:3 advanced-circuit:1
logistic-robot|Logistikroboter|bot|#f0a840|0.5|1|flying-robot-frame:1 advanced-circuit:2
construction-robot|Bauroboter|bot|#6cc95f|0.5|1|flying-robot-frame:1 electronic-circuit:2
roboport|Roboterhangar|bot|#a9b4bb|5|1|steel-plate:45 iron-gear-wheel:45 advanced-circuit:45
landfill|Landaufschüttung|ore|#9c8254|0.5|1|stone:50
small-lamp|Lampe|flask|#f7edc0|0.5|1|electronic-circuit:1 copper-cable:3 iron-plate:1`,
'Maschinen & Energie': `
assembling-machine-1|Montagemaschine 1|machine|#a4a9ad|0.5|1|electronic-circuit:3 iron-gear-wheel:5 iron-plate:9
assembling-machine-2|Montagemaschine 2|machine|#5f9ed6|0.5|1|steel-plate:2 electronic-circuit:3 iron-gear-wheel:5 assembling-machine-1:1
assembling-machine-3|Montagemaschine 3|machine|#c9c74c|0.5|1|speed-module:4 assembling-machine-2:2
electric-mining-drill|Elektrischer Erzförderer|machine|#d9a24a|2|1|electronic-circuit:3 iron-gear-wheel:5 iron-plate:10
stone-furnace|Steinofen|brick|#a38f6f|0.5|1|stone:5
steel-furnace|Stahlofen|brick|#8a939b|3|1|steel-plate:6 stone-brick:10
electric-furnace|Elektrischer Ofen|machine|#cfc3a4|5|1|steel-plate:10 advanced-circuit:5 stone-brick:10
chemical-plant|Chemiefabrik|flask|#cfd6db|5|1|steel-plate:5 iron-gear-wheel:5 electronic-circuit:5 pipe:5
pumpjack|Förderpumpe|machine|#79b38c|5|1|steel-plate:5 iron-gear-wheel:10 electronic-circuit:5 pipe:10
lab|Labor|flask|#d9c9f2|2|1|iron-gear-wheel:10 electronic-circuit:10 transport-belt:4
boiler|Heizkessel|engine|#b07a5a|0.5|1|stone-furnace:1 pipe:4
steam-engine|Dampfmaschine|engine|#9facb5|0.5|1|iron-gear-wheel:8 pipe:5 iron-plate:10
solar-panel|Solarpanel|chip|#4f79c9|10|1|steel-plate:5 electronic-circuit:15 copper-plate:5
accumulator|Akkumulator|box|#8fb6c9|10|1|iron-plate:2 battery:5
radar|Radar|bot|#a9b4bb|0.5|1|electronic-circuit:5 iron-gear-wheel:5 iron-plate:10
beacon|Effektverteiler|pole|#e0605a|15|1|electronic-circuit:20 advanced-circuit:20 steel-plate:10 copper-cable:10
speed-module|Geschwindigkeitsmodul|chip|#58c4ee|15|1|advanced-circuit:5 electronic-circuit:5
productivity-module|Produktivitätsmodul|chip|#ee9b4c|15|1|advanced-circuit:5 electronic-circuit:5
efficiency-module|Effizienzmodul|chip|#8bd66e|15|1|advanced-circuit:5 electronic-circuit:5
repair-pack|Reparaturkit|gear|#e0a050|0.5|1|electronic-circuit:2 iron-gear-wheel:2`,
'Militär': `
firearm-magazine|Magazin|ammo|#e0c04a|1|1|iron-plate:4
piercing-rounds-magazine|Panzerbrechendes Magazin|ammo|#e2493e|6|2|firearm-magazine:2 steel-plate:1 copper-plate:2
shotgun-shell|Schrotpatronen|ammo|#c9803c|3|1|copper-plate:2 iron-plate:2
grenade|Granate|ore|#6f8f57|8|1|iron-plate:5 coal:10
stone-wall|Mauer|brick|#a7a08f|0.5|1|stone-brick:5
gate|Tor|brick|#7f8a92|0.5|1|stone-wall:1 steel-plate:2 electronic-circuit:2
gun-turret|Geschützturm|machine|#c9a94a|8|1|iron-gear-wheel:10 copper-plate:10 iron-plate:20
laser-turret|Laser-Geschützturm|machine|#e06a5a|20|1|steel-plate:20 electronic-circuit:20 battery:12
flamethrower-turret|Flammenwerferturm|machine|#e08a3c|20|1|steel-plate:30 iron-gear-wheel:15 pipe:10 engine-unit:5
defender-capsule|Verteidiger-Kapsel|bot|#7ccf6e|8|1|piercing-rounds-magazine:3 electronic-circuit:3 iron-gear-wheel:3`
};
const ITEMS = {}, GROUPS = [];
for (const [group, text] of Object.entries(DATA)) {
  const ids = [];
  for (const line of text.trim().split('\n')) {
    const [id, name, kind, color, time, out, ing] = line.split('|');
    ITEMS[id] = { id, name, kind, color, group };
    if (time) ITEMS[id].recipe = { time: +time, out: +out, furnace: group === 'Schmelzen',
      ing: ing.split(' ').map(s => { const [i, n] = s.split(':'); return [i, +n]; }) };
    ids.push(id);
  }
  GROUPS.push({ group, ids });
}

const BELTS = [
  { name: 'Gelb', cap: 15, max: 4, color: '#f0c63c', ids: ['transport-belt', 'underground-belt', 'splitter'] },
  { name: 'Rot', cap: 30, max: 6, color: '#ff6a5a', ids: ['fast-transport-belt', 'fast-underground-belt', 'fast-splitter'] },
  { name: 'Blau', cap: 45, max: 8, color: '#5cc0ff', ids: ['express-transport-belt', 'express-underground-belt', 'express-splitter'] }];
const ASM = { 1: { speed: .5, kw: 75 }, 2: { speed: .75, kw: 150 }, 3: { speed: 1.25, kw: 375 } };
const FURN = {
  stone: { id: 'stone-furnace', size: 2, speed: 1, kw: 0 },
  steel: { id: 'steel-furnace', size: 2, speed: 2, kw: 0 },
  electric: { id: 'electric-furnace', size: 3, speed: 2, kw: 180 } };
// vorsichtig gerechnet: Teile pro Sekunde vom Band in die Maschine, ohne Stapelbonus
const ARM = { inserter: .8, 'fast-inserter': 2.2, 'long-handed-inserter': 1.1 };
const POLE = { small: { id: 'small-electric-pole', reach: 6 }, medium: { id: 'medium-electric-pole', reach: 8 } };
const PARTS = { 'express-transport-belt': 'Express-Fließband', 'express-underground-belt': 'Express unterirdisch', 'express-splitter': 'Express-Teiler' };
const nameOf = id => ITEMS[id]?.name || PARTS[id] || id;
const N = 0, E = 4, S = 8, W = 12, EPS = 1e-9;
const DEFAULTS = { target: 'automation-science-pack', rate: 60, asm: 2, furnace: 'stone', belt: 0, arm: 'fast', pole: 'medium', maxRow: 10, smelt: false, make: {} };

function isMade(id, o) {
  const r = ITEMS[id].recipe;
  if (!r) return false;
  if (id === o.target) return true;
  if (id in o.make) return o.make[id];
  return r.furnace ? o.smelt : true;
}

// Greifarme auswählen; liefert Geschwindigkeit in Rezepten/s
function chooseArms(slots, qNear, qFar, qOut, want, fast) {
  const kinds = fast ? ['inserter', 'fast-inserter'] : ['inserter'];
  let best = null;
  for (const k of kinds) for (let far = qFar ? 1 : 0; far <= (qFar ? slots - 1 : 0); far++)
    for (let near = 1; near + far <= slots; near++) {
      const v = Math.min(want, near * ARM[k] / qNear, qFar ? far * ARM['long-handed-inserter'] / qFar : 1e9);
      const cost = near + far + (k === 'inserter' ? 0 : .5);
      if (!best || v > best.v + EPS || (v > best.v - EPS && cost < best.cost)) best = { v, cost, k, near, far };
    }
  let bo = null;
  for (const k of kinds) for (let n = 1; n <= slots; n++) {
    const v = Math.min(best.v, n * ARM[k] / qOut), cost = n + (k === 'inserter' ? 0 : .5);
    if (!bo || v > bo.v + EPS || (v > bo.v - EPS && cost < bo.cost)) bo = { v, cost, k, n };
  }
  return { v: bo.v, near: best.near, far: best.far, inKind: best.k, out: bo.n, outKind: bo.k, limited: bo.v < want - EPS };
}

function makePlan(opts) {
  const o = { ...DEFAULTS, ...opts }, belt = BELTS[o.belt], half = belt.cap / 2, furn = FURN[o.furnace];
  // 1. Kette sortieren: Zutaten vor Produkten
  const order = [], seen = new Set();
  const recipeOf = id => {
    const r = ITEMS[id].recipe, m = r.furnace ? { ...furn } : { id: 'assembling-machine-' + o.asm, size: 3, ...ASM[o.asm] };
    const ing = r.ing.map(x => [...x]);
    if (r.furnace && !m.kw) ing.push(['coal', r.time / m.speed * 90 / 4000]);
    return { ...r, ing, m, fuel: r.furnace && !m.kw };
  };
  (function visit(id) {
    if (seen.has(id)) return; seen.add(id);
    if (isMade(id, o)) recipeOf(id).ing.forEach(([i]) => visit(i));
    order.push(id);
  })(o.target);
  // 2. Bedarf pro Sekunde
  const need = Object.fromEntries(order.map(i => [i, 0]));
  need[o.target] = o.rate / 60;
  for (const id of [...order].reverse()) if (isMade(id, o)) {
    const r = recipeOf(id); for (const [i, n] of r.ing) need[i] += need[id] / r.out * n;
  }
  const total = { ...need };
  const copies = Math.max(1, Math.ceil(Math.max(...Object.values(need)) / belt.cap - EPS));
  for (const i in need) need[i] /= copies;
  // 3. Reihen je Produkt
  const blocks = [];
  for (const id of order.filter(i => isMade(i, o))) {
    const r = recipeOf(id), per = Object.fromEntries(r.ing);
    const s = r.ing.map(x => x[0]).sort((a, b) => per[b] - per[a]);
    let near, far;
    if (r.fuel) { near = s; far = []; }
    else if (s.length < 4) { near = [s[0]]; far = s.slice(1); }
    else { near = [s[0], s[3]]; far = [s[1], s[2]]; }
    const sum = l => l.reduce((a, i) => a + per[i], 0);
    const arms = chooseArms(r.m.size, sum(near), sum(far), r.out, r.m.speed / r.time, o.arm === 'fast');
    const crafts = need[id] / r.out, first = Math.max(1, Math.ceil(crafts / arms.v - 1e-6));
    let count = first, rows = Math.ceil(count / o.maxRow), split;
    for (; ; rows++) {
      const n = Math.max(rows, 1); split = Array.from({ length: n }, (_, k) => Math.floor(count / n) + (k < count % n ? 1 : 0));
      const share = split.map(c => c / count), side = [0, 0];
      share.forEach((x, k) => side[k % 2] += x * need[id]);
      const shared = [near, far].filter(l => l.length > 1).flat();
      const ok = side.every(v => v <= half + 1e-6) && shared.every(i => share[0] * need[i] <= half + 1e-6);
      if (ok) break;
      if (n >= count) count = n + 1;   // jede Reihe braucht mindestens eine Maschine
    }
    const base = { id, near, far, arms, m: r.m, count, load: crafts / (count * arms.v), rate: need[id] };
    split.forEach((c, k) => blocks.push({ ...base, n: c, row: k, rows: split.length, index: blocks.length }));
  }
  // 4. Hauptstränge
  const lanes = {}; order.forEach((id, i) => lanes[id] = { id, x: 2 * i + 1, taps: [], joins: [], raw: !isMade(id, o) });
  const T = order.length, C2 = 2 * T + 1, C4 = C2 + 2, C5 = C2 + 3, M0 = C2 + 4;
  const ents = [], hor = [];
  let cur = 0, w = 0;
  const add = (name, x, y, dir, extra) => { const e = { name, x, y, dir, w: 1, h: 1, step: cur, ...extra }; ents.push(e); w = Math.max(w, x + e.w); return e; };
  const belts = (x0, x1, y, dir, items) => { for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) add(belt.ids[0], x, y, dir, { items }); };
  const lift = (x, y0, y1, items) => { const d = y1 >= y0 ? S : N; for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) add(belt.ids[0], x, y, d, { items }); };
  const pole = POLE[o.pole]; let t = 5, lastPole = null;
  for (const b of blocks) {
    cur = b.index;
    const z = b.m.size, xs = [], ps = [];
    for (let i = 0; i < b.n; i++)
      if (o.pole === 'medium') { const p = i >> 1, x = M0 + p * (2 * z + 1); xs.push(x + (i % 2 ? z + 1 : 0)); if (!(i % 2)) ps.push(x + z); }
      else { xs.push(M0 + 1 + i * (z + 1)); ps.push(M0 + i * (z + 1)); }
    if (o.pole === 'small') ps.push(M0 + b.n * (z + 1));
    const right = xs.at(-1) + z - 1, outEnd = xs.at(-1) + (z === 3 ? [1, 1, 2] : [0, 1])[b.arms.out - 1];
    const tap = (id, y, to) => { const l = lanes[id]; l.taps.push(y); hor.push({ kind: 'tap', id, y, to, step: cur }); };
    let nearY, lastTap;
    const [a, d] = b.near, [f, g] = b.far;
    if (d && !f) {              // ein Band, zwei Sorten
      nearY = t + 1; lastTap = t + 3;
      tap(a, t, C2 - 1); lift(C2, t, t, [a]); tap(d, t + 3, C2 - 1); lift(C2, t + 3, t + 2, [d]);
      belts(C2, right, nearY, E, [a, d]);
    } else if (!f) { nearY = lastTap = t; tap(a, t, right); }
    else {
      let y;
      if (g) { tap(f, t, C2 - 1); lift(C2, t, t, [f]); tap(g, t + 3, C2 - 1); lift(C2, t + 3, t + 2, [g]); belts(C2, right, t + 1, E, [f, g]); nearY = t + 2; y = t + 6; }
      else { tap(f, t, right); nearY = t + 1; y = t + 3; }
      if (d) {
        tap(a, y, C2); lift(C2 + 1, y, y, [a]); tap(d, y + 3, C2); lift(C2 + 1, y + 3, y + 2, [d]);
        add(belt.ids[0], C2 + 1, y + 1, E, { items: [a, d] }); lift(C4, y + 1, nearY + 1, [a, d]); belts(C4, right, nearY, E, [a, d]); lastTap = y + 3;
      } else { tap(a, y, C4 - 1); lift(C4, y, nearY + 1, [a]); belts(C4, right, nearY, E, [a]); lastTap = y; }
    }
    const top = nearY + 2, outY = top + z + 1, R = Math.max(outY, lastTap + 3);
    xs.forEach(x => {
      add(b.m.id, x, top, N, { w: z, h: z, recipe: b.id });
      const cols = z === 3 ? [0, 2, 1] : [0, 1]; let c = 0;
      if (b.arms.far) for (let i = 0; i < b.arms.far; i++) add('long-handed-inserter', x + [1, 2][i], nearY + 1, N, { items: b.far, arm: 1 });
      for (let i = 0; i < b.arms.near; i++) { const col = b.arms.far === 2 ? 0 : cols[c++]; add(b.arms.inKind, x + col, nearY + 1, N, { items: b.near, arm: 1 }); }
      const oc = z === 3 ? [1, 0, 2] : [0, 1];
      for (let i = 0; i < b.arms.out; i++) add(b.arms.outKind, x + oc[i], outY - 1, N, { items: [b.id], arm: 1 });
    });
    if (lastPole) {             // Stromverbindung zur vorigen Reihe
      let y = lastPole.y; while (nearY + 1 - y > pole.reach) { y = Math.min(y + pole.reach, t - 1); add(pole.id, lastPole.x, y, N, { pole: 1 }); if (y === t - 1) break; }
    }
    ps.forEach(x => { add(pole.id, x, nearY + 1, N, { pole: 1 }); add(pole.id, x, outY - 1, N, { pole: 1 }); });
    lastPole = { x: ps[0], y: outY - 1 };
    const L = lanes[b.id], west = b.row % 2 === 1;
    let from = outEnd;
    if (R !== outY) { belts(C5 + 1, outEnd, outY, W, [b.id]); lift(C5, outY, R - 1, [b.id]); from = C5; }
    hor.push({ kind: 'out', id: b.id, y: R, from, to: west ? L.x : L.x + 1, step: cur });
    if (west) { lift(L.x - 1, R, R + 1, [b.id]); add(belt.ids[0], L.x - 1, R + 2, E, { items: [b.id] }); L.joins.push(R + 2); } else L.joins.push(R);
    Object.assign(b, { y0: t - 1, y1: R + 2, x1: right, top, outY, nearY, xs });
    t = R + 4;
  }
  const h = t;
  const stepAt = y => { const b = blocks.find(b => y <= b.y1 + 1); return b ? b.index : blocks.length - 1; };
  // 5. Abzweige und Hauptstränge zeichnen
  for (const l of Object.values(lanes)) {
    l.start = l.raw ? 0 : l.joins[0];
    l.end = l.id === o.target ? h - 1 : Math.max(...l.taps);
  }
  for (const q of hor) {
    cur = q.step; const l = lanes[q.id];
    if (q.kind === 'tap') { q.a = q.y === l.end ? l.x : l.x + 1; q.b = q.to; belts(q.a, q.b, q.y, E, [q.id]); }
    else { q.a = q.to; q.b = q.from; belts(q.a, q.b, q.y, W, [q.id]); }
  }
  for (const l of Object.values(lanes)) {
    const busy = new Set(l.joins), split = new Set();
    for (const y of l.taps) if (y !== l.end) { split.add(y - 1); busy.add(y - 1); busy.add(y); }
    const cross = hor.filter(q => q.a <= l.x && q.b >= l.x && q.y > l.start && q.y < l.end && !(q.id === l.id && q.kind === 'tap')).map(q => q.y).sort((a, b) => a - b);
    const skip = new Map();
    for (let i = 0; i < cross.length;) {
      let j = i;
      while (j + 1 < cross.length && cross[j + 1] - cross[i] + 1 <= belt.max && ![...busy].some(y => y > cross[j] && y < cross[j + 1])) j++;
      skip.set(cross[i] - 1, cross[j] + 1); i = j + 1;
    }
    const last = l.id === o.target ? l.end : l.end - 1;
    for (let y = l.start; y <= last; y++) {
      cur = stepAt(y);
      if (skip.has(y)) { const to = skip.get(y); add(belt.ids[1], l.x, y, S, { ug: 'input', to, items: [l.id] }); cur = stepAt(to); add(belt.ids[1], l.x, to, S, { ug: 'output', from: y, items: [l.id] }); y = to; }
      else if (split.has(y)) add(belt.ids[2], l.x, y, S, { w: 2, split: 1, items: [l.id] });
      else add(belt.ids[0], l.x, y, S, { items: [l.id] });
    }
  }
  const count = {}; ents.forEach(e => count[e.name] = (count[e.name] || 0) + 1);
  const kw = blocks.reduce((a, b) => a + b.n * b.m.kw * Math.min(1, b.load), 0) + ents.filter(e => e.arm).length * 13;
  return { o, order, need, total, copies, blocks, lanes, ents, w: w + 1, h, count, belt, kw, T };
}

// Blaupause (Format 2.x)
function blueprint(plan, step = -1) {
  const list = plan.ents.filter(e => step < 0 || e.step === step), entities = list.map((e, i) => {
    const b = { entity_number: i + 1, name: e.name, position: { x: e.x + e.w / 2, y: e.y + e.h / 2 } };
    if (e.dir) b.direction = e.dir;
    if (e.ug) b.type = e.ug;
    if (e.recipe && e.name.startsWith('assembling')) b.recipe = e.recipe;
    return b;
  });
  const reach = POLE[plan.o.pole].reach + .5, ps = list.map((e, i) => [e.x, e.y, i + 1, e.pole]).filter(p => p[3]);
  const edges = [];
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const d = Math.hypot(ps[i][0] - ps[j][0], ps[i][1] - ps[j][1]); if (d <= reach) edges.push([d, i, j]); }
  edges.sort((a, b) => a[0] - b[0]);
  const root = ps.map((_, i) => i), find = i => root[i] === i ? i : root[i] = find(root[i]), wires = [];
  for (const [, i, j] of edges) { const a = find(i), b = find(j); if (a !== b) { root[a] = b; wires.push([ps[i][2], 5, ps[j][2], 5]); } }
  return { blueprint: { item: 'blueprint', label: nameOf(plan.o.target).slice(0, 60) + (step < 0 ? '' : ' – Schritt ' + (step + 1)),
    icons: [{ signal: { name: plan.o.target }, index: 1 }], entities, wires, version: 562949953421312 } };
}
if (typeof module !== 'undefined') module.exports = { makePlan, blueprint, ITEMS, BELTS, ARM, POLE, GROUPS, DATA, isMade };
