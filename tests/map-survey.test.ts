import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import type { Geometry, Pt } from '../src/ui/map';
import { atlasPlaces } from '../src/ui/places';

const map: Geometry = JSON.parse(readFileSync('public/map/regions.json', 'utf8'));
const edges = map.borders!;
const domestic = map.regions.filter(r => r.kind === 'region');
const area = (ring: Pt[]) => Math.abs(ring.reduce((sum, [x, y], i) => {
  const [u, v] = ring[(i + 1) % ring.length]!;
  return sum + x * v - y * u;
}, 0)) / 2;
const inside = ([x, y]: Pt, ring: Pt[]) => ring.reduce((hits, [a, b], i) => {
  const [c, d] = ring[(i + 1) % ring.length]!;
  return hits + Number((b > y) !== (d > y) && x < a + (c - a) * (y - b) / (d - b));
}, 0) % 2 === 1;

test('the continental and national silhouettes are completely partitioned', () => {
  expect(domestic).toHaveLength(5);
  expect(map.regions).toHaveLength(14);
  expect(domestic.reduce((n, r) => n + area(r.polygon), 0)).toBeCloseTo(area(map.kunasai), 5);
  expect(map.regions.reduce((n, r) => n + area(r.polygon), 0)).toBeCloseTo(area(map.mainland), 5);
  for (const edge of edges) {
    expect(new Set(edge.between).size).toBe(edge.type === 'coast' ? 1 : 2);
  }
  const foreign = map.regions.filter(r => r.kind === 'country');
  expect(foreign.sort((a, b) => area(b.polygon) - area(a.polygon))[0]!.id).toBe('arenza');
  expect(edges.some(e => e.between.includes('vassel') && e.between.includes('cabral'))).toBe(true);
});

test('no frontier cuts across another frontier or the shore', () => {
  const side = ([x, y]: Pt, [u, v]: Pt, [p, q]: Pt) => (u - x) * (q - y) - (v - y) * (p - x);
  const lines = edges.flatMap(e => e.line.slice(1).map((p, i) => [e.line[i]!, p] as const));
  for (let i = 0; i < lines.length; i++) {
    const [a, b] = lines[i]!;
    for (let j = i + 1; j < lines.length; j++) {
      const [c, d] = lines[j]!;
      if (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0) {
        throw Error('Crossing near ' + a + ' and ' + c);
      }
    }
  }
});

test('labels, towns and the strait are on the correct side of their boundaries', () => {
  for (const r of map.regions) expect(inside(r.center, r.polygon), r.id).toBe(true);
  for (const p of Object.values(map.points)) {
    const foreign = map.regions.some(r => r.id === p.region && r.kind === 'country');
    expect(inside(p.at, map.kunasai), p.name).toBe(p.kind !== 'sea' && !foreign);
    if (p.region) expect(inside(p.at, map.regions.find(r => r.id === p.region)!.polygon), p.name).toBe(true);
  }
});

test('all recorded hometowns and named story settlements have a reachable atlas briefing', () => {
  const cities = atlasPlaces(map).filter(p => p.kind === 'city');
  const profiles: { hometown?: string }[] = JSON.parse(readFileSync('content/characters.json', 'utf8'));
  const names = new Set([...profiles.flatMap(p => p.hometown ? [p.hometown] : []), 'Santa Fé', 'Porto Jari', 'Saint Alder']);
  for (const name of names) {
    const matches = cities.filter(p => p.name === name);
    expect(matches, name).toHaveLength(1);
    const city = matches[0]!;
    expect(city.description.trim(), name).toBeTruthy();
    expect(map.points[city.id] || ['federation', 'zharan'].includes(city.area ?? ''), name).toBeTruthy();
  }
});

test('Ibira covers about two fifths of Kunasai and Orvane closes the eastern belt', () => {
  const ibira = domestic.find(r => r.id === 'ibira')!;
  expect(area(ibira.polygon) / area(map.kunasai)).toBeCloseTo(.40, 2);
  const neighbours = (id: string) => new Set(edges.filter(e => e.between.includes(id)).flatMap(e => e.between));
  for (const id of ['tarev', 'tapira', 'arenza', 'selvara']) expect(neighbours('orvane').has(id)).toBe(true);
  for (const r of domestic) expect(neighbours('arenza').has(r.id)).toBe(false);
});

test('Torreval reaches both canal mouths and the painted land continues beyond them', () => {
  const south = map.regions.find(r => r.id === 'torreval')!;
  for (const p of map.canal) expect(south.polygon).toContainEqual(p);
  expect(Math.max(...map.terrain.map(p => p[1]))).toBeGreaterThan(Math.max(...map.canal.map(p => p[1])));
});
