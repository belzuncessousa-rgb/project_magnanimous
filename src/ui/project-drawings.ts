import { h } from './dom';
import type { Project } from '../content/schema';

// One survey sheet and one detail per site. The drawings are illustrative, without invented dimensions.
const repeat = (count: number, dx: number, path: string) =>
  Array.from({ length: count }, (_, i) => `<g transform="translate(${i * dx} 0)">${path}</g>`).join('');
const drawings: Record<number, [string, string][]> = {
  1: [
    ['Borehole survey', Array.from({ length: 10 }, (_, i) => `<path transform="translate(0 ${i*17})" d="M20 100Q130 12 260 92T530 110T780 85"/>`).join('') + repeat(5, 151, '<path d="M99 41v288m-9 0h18M90 41h18" stroke-dasharray="8 3"/>')],
    ['Core section', '<path d="M30 74h740v205H30z M30 134l230 50 370-64 140 13v51l-140-13-370 64-230-50Z" fill="#ccecff18"/>'+repeat(4,185,'<path d="M95 36h26v277H95zM95 63h26M95 270h26"/>')],
  ],
  2: [
    ['Laboratory floor', '<path d="M40 35H760V310H40zM40 160H760M40 185H760"/>'+repeat(6,120,'<path d="M40 35v125m0 25v125M62 60h73v25H62zM62 245h73v25H62zM62 105h73v18H62zM62 207h73v18H62z"/>')],
    ['Teaching wing', '<path d="M20 295h760M49 285V85L400 35l351 50v200zM49 100h702M49 186h702M49 196h702"/>'+repeat(10,69,'<path d="M65 112h48v60H65zM89 112v60m-24 42h48v58H65zM89 214v58"/>')],
  ],
  3: [
    ['Rainwater collection','<path d="M25 128L182 50l160 78H25m30 0v163h256V128M110 291v-91h63v91M331 128v48h153V97h73M322 128v57h171v-79h64M436 130l150-54 154 54v162H436zM436 130h304M20 292h756"/>'],
    ['Cistern section','<path d="M140 115l260-76 260 76v169H140z M140 115h520M160 115v150h480V115M160 153h480M400 39v245" /><path d="M160 153h480v112H160Z" fill="#95deff44"/><path d="M80 281h640M645 220h90v12h-90"/>'],
  ],
  4: [
    ['Viaduct elevation', '<path d="M24 93h750v76H24zM24 83h750M24 179h750"/>'+repeat(15,50,'<path d="M24 169l50-76v76L24 93z"/>')+repeat(4,250,'<path d="M10 179h28v10H10zM17 189l-6 112h26l-6-112M5 301h38v11H5z"/>')],
    ['Track and sidings',repeat(36,21,'<path d="M27 70h7v80h-7z"/>')+'<path d="M20 88h760M20 94h760M20 126h760M20 132h760M90 94C350 94 350 228 600 228H780M90 132C350 132 350 266 600 266H780"/>'+repeat(9,21,'<path d="M598 210v78"/>')],
  ],
  5: [
    ['Landing plan','<path d="M35 16Q90 138 262 121T545 83T770 121M35 69Q90 191 262 174T545 136T770 174M354 110v148h-91v38h281v-38h-96V97"/>'+repeat(8,11,'<path d="M360 110v146"/>')+repeat(9,32,'<circle cx="274" cy="278" r="5"/>')],
    ['Timber pier','<path d="M40 130h720v19H40zM40 98h720M30 205h740M30 212h740M30 295Q250 310 770 265"/>'+repeat(9,85,'<path d="M50 85v217h10V85zM60 149l75 100m0-100L60 249"/>')],
  ],
  6: [
    ['Settling tanks',repeat(3,240,'<g transform="translate(160 175)"><circle r="96"/><circle r="88"/><circle r="18"/><path d="M-96 -4H96v8H-96zM0 -96V96M96 0h48M-96 0h-48"/></g>')],
    ['Drainage trench','<path d="M20 92h760M20 105h760M150 92l63 194h374l63-194M220 267h360"/><circle cx="400" cy="188" r="78"/><circle cx="400" cy="188" r="68"/><path stroke-dasharray="8 5" d="M400 24v296M45 188h710"/>'],
  ],
};

export function projectDrawing(p: Project) {
  const plan = h('section', { class: 'works-plan' });
  const views = drawings[p.flag] ?? [];
  const graphic = h('div', { class: 'works-graphic' });
  const buttons = views.map(([label, path], i) => h('button', { onclick: () => {
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    graphic.innerHTML = `<svg viewBox="0 0 800 350" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="2">
      <path stroke-width="1" d="M10 28V10h18m744 0h18v18M10 322v18h18m744 0h18v-18"/>${path}</svg>`;
    code.textContent = `PL / 0${p.flag} — ${i ? 'B' : 'A'}`;
  } }, label));
  const code = h('span');
  buttons[0]?.click();
  plan.append(h('small', {}, 'Planning & Development   /   Public works'), h('h2', {}, p.name),
    h('div', {}, ...buttons), graphic, h('footer', {}, code, h('span', {}, 'Not to scale')));
  return plan;
}
