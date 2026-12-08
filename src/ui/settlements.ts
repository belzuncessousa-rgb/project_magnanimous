import { s } from './dom';

type Lot = [x: number, y: number, width: number, angle: number];
type Grove = [x: number, y: number, size: number];

interface Town {
  roads: number[];
  lots: Lot[];
  outlyingLots: Lot[];
  groves: Grove[];
  tower: [number, number];
}

const TOWNS: Record<string, Town> = {
  capital: {
    roads: [-163, -104, -39, 12, 70, 143],
    lots: [
      [-6, -4, 2.4, -23], [-2.8, -4.9, 2.2, 13], [1.1, -5.8, 2.4, -31], [4.3, -4.6, 2, -30],
      [-7.1, -1.6, 2.1, 11], [-4.4, -1.5, 2.8, 15], [3.7, -1.6, 2.7, -11], [6.9, -2.2, 1.9, -11],
      [-5.3, 1.2, 2.4, -15], [-1.5, 1.8, 2.3, -6], [1.7, 1.3, 2.6, -12], [6.4, 1.1, 2.4, 14],
      [-3.6, 4.3, 1.9, -28], [0, 4.8, 2.6, 17], [4.1, 3.8, 2.3, 10],
    ],
    outlyingLots: [[-8.9, -0.3, 1.2, 10], [-5.5, 5.1, 1.4, -30], [-0.8, -7.1, 1, 0], [4.7, 5.8, 1.5, 7], [8.2, 2.2, 1.3, 12]],
    groves: [[-8.3, -5.1, 1.9], [-7.2, 4.5, 1.8], [2.5, 6.1, 1.7], [7.1, 4, 1.5], [8.1, -4.9, 1.8]],
    tower: [-0.6, -2.8],
  },
  katanai: {
    roads: [-153, -69, 32, 119],
    lots: [[-4.1, -2.5, 2, 20], [-1.5, -3.7, 1.7, -24], [1.7, -2.7, 2.2, -19],
      [-4.7, 0.7, 2.2, 17], [-1.6, 0.3, 1.7, 10], [3.5, 0.1, 2.3, 12], [0.5, 2.1, 2.2, -25], [3.4, 2.8, 1.5, -22]],
    outlyingLots: [[-5.8, -1, 1.1, 11], [-2.2, 3.1, 1.3, -18], [5.4, 1.4, 1.2, 8]],
    groves: [[-5.5, 2.6, 1.6], [0.8, -4.7, 1.7], [5.4, -2.2, 1.8]],
    tower: [0.7, -0.9],
  },
  'st-veldra': {
    roads: [-128, -23, 62, 163],
    lots: [[-3.8, -2, 1.9, -30], [-0.7, -3.6, 2.3, 12], [2.2, -2.4, 2, -4], [4.9, -1.6, 1.8, 6],
      [-4.5, 0.4, 1.8, -24], [-2, 1.9, 2.6, 19], [1, 2.9, 2.1, 23], [3.1, 1.3, 1.9, -17]],
    outlyingLots: [[-5.6, -3, 1.2, -23], [-3.8, 3.4, 1.3, 14], [4.9, 2.6, 1.4, -6]],
    groves: [[-5.3, 2, 1.6], [1.9, -4.6, 1.5], [5.9, 0.6, 1.7]],
    tower: [0, -0.9],
  },
  'vila-tamarin': {
    roads: [-145, 12, 103],
    lots: [[-3, -1.6, 1.9, 15], [-0.6, -2.6, 1.7, -19], [2.1, -1.8, 1.8, 28], [-2.1, 0.8, 1.7, 12], [1.1, 1.9, 2.2, 28]],
    outlyingLots: [[-4.1, 0.5, 1.1, -17], [3.6, 0.1, 1.3, 19]],
    groves: [[-3.5, 2, 1.7], [0.2, 3.6, 1.4], [3.8, -2.2, 1.7]],
    tower: [0.1, -0.4],
  },
  atiaiaba: {
    roads: [-146, -73, 43, 126],
    lots: [[-2.9, -2.8, 2.1, 8], [0, -3.8, 1.8, 20], [2.4, -3.1, 1.9, 32], [-4.1, -0.5, 2, 12],
      [-2.2, 1.2, 2.3, -21], [2.8, 0.4, 2.1, 22], [3.8, 2.6, 1.9, 35], [0.4, 2.1, 1.9, -16]],
    outlyingLots: [[-4.9, 1.5, 1.4, -15], [0.7, 4.1, 1.3, 15], [4.8, -1.2, 1, 11]],
    groves: [[-4.9, -3.3, 1.6], [2.2, 4.5, 1.5], [5.6, 0.6, 1.8]],
    tower: [0.7, -0.8],
  },
  'sugar-bay': {
    roads: [-59, 12, 79],
    lots: [[-2.9, -3, 1.8, 36], [-0.4, -3.7, 2.2, -7], [2.5, -2.5, 2.6, 23], [-3.1, -0.7, 2.2, 19],
      [2.9, 0.2, 2.1, -10], [-2.5, 1.8, 2.3, 28], [0.2, 2.6, 2.5, 18], [2.8, 3.4, 1.7, 16]],
    outlyingLots: [[-4.3, -1.9, 1.2, 27], [0.8, -5.2, 1.3, -5], [4.7, 1.7, 1.1, 8]],
    groves: [[-4.4, 2.4, 1.6], [0.4, 4.5, 1.7], [4.9, -1.4, 1.6]],
    tower: [-0.4, -1],
  },
};

const ROOFS = ['#ae825b', '#be925e', '#94684d', '#b58c64', '#977451', '#b99a70'];

function buildings(lots: Lot[]): SVGGElement {
  return s('g', {}, ...lots.map(([x, y, width, angle], index) =>
    s('g', { transform: `translate(${x} ${y}) rotate(${angle}) scale(${width / 2})` },
      s('path', { d: 'M-1 -.64 .95 -.57 1.37 .23 .98 1.12 -.94 .88Z', fill: '#464437', opacity: 0.75 }),
      s('path', { d: 'M-1 -.54 -.66 -1 1 -.82 1.12 .22 -.77 .35Z', fill: ROOFS[index % ROOFS.length] }),
      s('path', { class: 'settlement-detail', d: 'M-.91 -.43 -.65 -.83 .94 -.68', fill: 'none', stroke: '#dbc095', 'stroke-width': 0.23, opacity: 0.65 }),
      s('path', { class: 'settlement-detail', d: 'M-.77 .35 1.12 .22 .98 .7 -.78 .8Z', fill: '#8b7857' }),
    )));
}

function trees(groves: Grove[]): SVGGElement {
  return s('g', {}, ...groves.map(([x, y, size]) =>
    s('g', { transform: `translate(${x} ${y}) scale(${size})` },
      s('path', { d: 'M-.94 .26 Q-.8-.42-.34-.48 Q-.08-.88 .29-.55 Q.76-.57 .91-.03 Q.98 .38 .47 .55 Q-.32 .66-.94 .26Z', fill: '#344b37', opacity: 0.74 }),
      s('path', { class: 'settlement-detail', d: 'M-.74 .12 Q-.63-.36-.26-.31 Q-.25-.64 .16-.51 Q.35-.43 .36-.23 Q.76-.25 .74 .04 Q.15-.19-.08 .28Z', fill: '#6a7751', opacity: 0.7 }),
    )));
}

/** Decorative terrain artwork centred on an existing map point. */
export function settlement(id: string, at: [number, number]): SVGGElement {
  const group = s('g', {
    class: 'settlement', transform: `translate(${at[0]} ${at[1]})`,
    'aria-hidden': 'true', 'pointer-events': 'none',
  });
  const town = Object.hasOwn(TOWNS, id) ? TOWNS[id] : undefined;
  if (!town) return group;

  const roads = s('g', {}, ...town.roads.map((angle, index) => s('path', {
    d: 'M-.95 -.34 C4.6 -.08 7.6-.65 10.2 .43 Q12.3 1.4 16.7 .85 Q12.3 1.71 10.05 .79 C6.9-.2 3.6 .75-.95 .35Z',
    transform: `rotate(${angle}) scale(${0.83 + (index % 3) * 0.17} ${index % 2 ? -1 : 1})`,
    fill: '#ab9166', opacity: 0.63,
  })));
  const [towerX, towerY] = town.tower;
  const tower = s('g', { transform: `translate(${towerX} ${towerY})` },
    s('path', { d: 'M-.95-1.4 1.07-1.37 1.52 .72 -.73 1.23Z', fill: '#4d4a39' }),
    s('path', { d: 'M-.83-1.49 .79-1.42 .75 .73 -.85 .71Z', fill: '#bc9f76' }),
    s('path', { d: 'M-1.06-1.41 -.08-3.18 1.09-1.35 .23-1Z', fill: '#775743' }),
    s('path', { class: 'settlement-detail', d: 'M-1-1.45 -.08-3.18 -.27-1.24Z M-.22-.79 .13-.79 .13-.16 -.22-.15Z', fill: '#ddbd91' }),
  );
  group.append(
    roads,
    trees(town.groves),
    buildings(town.lots),
    s('g', { class: 'settlement-detail', opacity: 0.87 }, buildings(town.outlyingLots)),
    tower,
  );
  return group;
}
