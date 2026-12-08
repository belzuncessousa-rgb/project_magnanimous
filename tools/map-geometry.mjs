// Survey grid is 500 × 693, aligned with the December v2 painting. The ocean-facing
// contour is digitised in reference/arvain-coast.json, clockwise to the canal.
// Each inland route is authored once. Neighbours traverse it in opposite directions.
import { readFileSync, writeFileSync } from 'node:fs';
const coast = JSON.parse(readFileSync(new URL('../reference/arvain-coast.json', import.meta.url)));
export const VIEWBOX = { x: -55, y: 140, w: 800, h: 1120 };
const world = ([x,y]) => [+(x*1.6-55).toFixed(2), +(140+y*1120/693).toFixed(2)];
const shores = {
  A:[398,98], B:[439,99], C:[444,157], D:[419,245], E:[486,414], F:[352,538],
  G:[125,521], H:[20,421], I:[72,342], J:[193.43,301.69], K:[188,256], L:[271,177], M:[320,186],
};
const index = Object.fromEntries(Object.entries(shores).map(([id,[x,y]]) => {
  const distances = coast.map(([u,v]) => Math.hypot(x-u,y-v));
  return [id, distances.indexOf(Math.min(...distances))];
}));
const nodes = {
  N:[232,224], O:[327,222], P:[343,298], Q:[327,394], R:[316,432], S:[317,504],
  T:[167,468], U:[87,424], V:[101,401], W:[254,301], X:[238,397],
  Y:[333,240], Z:[329,325],
};
const routes = new Map();
const key = (a,b) => [a,b].sort().join('');
function route(a,b,points) {
  routes.set(key(a,b), {from:a, line:points.map(world), between:[]});
}
const ends = Object.keys(shores);
ends.forEach((a,i) => {
  const b = ends[(i+1)%ends.length];
  nodes[a] = coast[index[a]];
  const ring = index[b] > index[a] ? coast : coast.concat(coast);
  route(a,b,ring.slice(index[a],index[b]+ring.length-coast.length+1));
});
// Follow the narrows, hill crests and river bends of the review overlay. Rounded
// corners preserve the exact junctions and avoid artificial straight partitions.
function draw(ab, ...via) {
  const [a,b] = ab;
  let pts = [nodes[a], ...via, nodes[b]];
  for (let i=0;i<2;i++) pts = [pts[0], ...pts.slice(1).flatMap(([x,y],j) => {
    const [u,v]=pts[j];
    return [[.75*u+.25*x,.75*v+.25*y],[.25*u+.75*x,.25*v+.75*y]];
  }), pts.at(-1)];
  route(a,b,pts);
}
nodes.a=[417,102]; draw('Ba',[428,104]); draw('aA',[406,98]);
draw('KN',[202,258],[214,247],[223,232]);
draw('NL',[243,213],[257,204],[265,190]);
draw('MO',[323,194],[335,202],[338,211]);
draw('OC',[351,214],[365,201],[372,179],[393,169],[412,165]);
draw('OY',[324,232]);
draw('NY',[246,222],[265,228],[284,230],[302,236],[314,241]);
draw('YP',[327,255],[335,269],[343,275],[347,288]);
draw('PD',[359,289],[371,274],[380,255],[401,250]);
draw('PZ',[343,307],[334,314]);
draw('JW',[206,299],[218,303],[234,300]);
draw('WZ',[267,301],[284,307],[303,306],[321,317]);
draw('ZQ',[338,334],[345,347],[336,363],[331,381]);
draw('WX',[248,311],[248,324],[258,333],[250,345],[258,357],[254,378],[248,391]);
draw('IV',[85,353],[87,365],[100,378],[105,390]);
draw('VX',[124,404],[151,402],[175,397],[192,401],[211,396],[226,395]);
draw('XQ',[253,400],[273,399],[292,395],[310,396]);
draw('QR',[324,404],[322,415],[317,422]);
draw('RE',[337,440],[355,437],[379,430],[403,420],[428,415],[455,419],[473,413]);
draw('RS',[331,448],[327,462],[316,479],[314,493]);
draw('SF',[327,506],[343,513],[345,526]);
draw('ST',[291,509],[267,513],[245,506],[228,496],[207,493],[184,488],[170,481]);
draw('GT',[139,508],[155,499],[161,485]);
draw('TU',[141,468],[114,457],[99,446],[92,433]);
draw('UV',[93,418],[99,411]);
draw('UH',[77,429],[55,423],[40,421]);
export const REGIONS = [];
function ringPoints(ring,id) {
  const polygon=[];
  [...ring].forEach((a,i) => {
    const b=ring[(i+1)%ring.length], edge=routes.get(key(a,b));
    if(!edge) throw Error('Missing route '+a+b);
    if (id) edge.between.push(id);
    polygon.push(...(edge.from===a ? edge.line : [...edge.line].reverse()).slice(0,-1));
  });
  return polygon;
}
const domestic = new Set(['tekoku', 'ibicui', 'mognagna', 'tapira', 'ibira']);
function region(id,name,ring,center) {
  const polygon=ringPoints(ring,id);
  REGIONS.push({id,name,kind:domestic.has(id)?'region':'country',polygon,center:world(center)});
}
region('tekoku','Tekoku','NLMOY',[284,211]);
region('ibicui','Ibicuí','JKNYPZW',[276,265]);
region('mognagna','Mognagna','IJWXV',[184,360]);
region('tapira','Tapira','WZQX',[292,360]);
region('ibira','Ibira','VXQRSTU',[217,448]);
region('veldmoor','Veldmoor','ABa',[431,78]);
region('tarev','Tarev','MAaBCO',[390,152]);
region('orvane','Orvane','OCDPY',[380,229]);
region('arenza','Arenza','PDERQZ',[403,351]);
region('selvara','Selvara','REFS',[401,475]);
region('torreval','Torreval','SFGT',[239,550]);
region('cabral','Cabral','TGHU',[105,477]);
region('mondrath','Mondrath','KLN',[162,215]);
region('vassel','Vassel','HIVU',[59,386]);
export const BORDERS=[...routes.values()].map(({between,line})=>({
  between,line,type:between.length===1?'coast':between.every(id=>domestic.has(id))?'internal':'international',
}));
const places = {
 capital:['New Veldrania',null,254,301,'capital'], katanai:['Katanaí','ibicui',206,272,'city'],
 'st-veldra':['St. Veldra','ibicui',300,283,'city'], 'vila-tamarin':['Vila Tamarin','ibicui',226,288,'place'],
 atiaiaba:['Atiaiaba','tekoku',310,198,'city'], 'sugar-bay':['Sugar Bay','mognagna',154,332,'city'],
 'mognagna-sertao':['The sertão','mognagna',158,381,'place'], 'tapira-mines':['Tapira highlands','tapira',321,359,'place'],
 'upper-ibira':['Upper Ibira river','ibira',293,454,'place'], 'taua-hills':['Tauá Hills','ibira',254,472,'place'],
 strait:['Mondrath Strait',null,103,295,'sea'],
};
export const POINTS=Object.fromEntries(Object.entries(places).map(([id,[name,region,x,y,kind]])=>[id,{name,region,at:world([x,y]),kind}]));
const regions=REGIONS;
const mainland = ringPoints('ABCDEFGHIJKLM');
const kunasai = ringPoints('IJKNLMOYPZQRSTUV');
for (const [key,edge] of routes) {
  if (edge.between.length !== (ends.includes(edge.from) && ends.includes(key.replace(edge.from,'')) ? 1 : 2))
    throw new Error('Incorrect frontier ownership: '+key);
}
writeFileSync(new URL('../public/map/regions.json', import.meta.url), JSON.stringify({ viewBox: VIEWBOX, mainland, kunasai, regions, borders: BORDERS, points: POINTS }));

// Political layout reference: one country fill for Kunasai; only international borders.
const politicalFill = {
  kunasai: '#9a744d', veldmoor: '#718496', tarev: '#93816f', orvane: '#718d80',
  arenza: '#798da0', selvara: '#81916f', torreval: '#9e8966', cabral: '#aa795e',
  mondrath: '#7b718d', vassel: '#648f8a',
};
const path = r => 'M' + r.polygon.map(p => p.join(',')).join(' L') + ' Z';
const borderPath = b => 'M' + b.line.map(p => p.join(',')).join(' L');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.w} ${VIEWBOX.h}" width="800" height="1120">
<rect x="${VIEWBOX.x}" y="${VIEWBOX.y}" width="${VIEWBOX.w}" height="${VIEWBOX.h}" fill="#345451"/>
${regions.map(r => `<path d="${path(r)}" fill="${politicalFill[r.kind === 'region' ? 'kunasai' : r.id] ?? '#9a9885'}"/>`).join('\n')}
${BORDERS.filter(b => b.type === 'coast').map(b => `<path d="${borderPath(b)}" fill="none" stroke="#34453a" stroke-width="2" stroke-linecap="round"/>`).join('\n')}
${BORDERS.filter(b => b.type === 'international').map(b => `<path d="${borderPath(b)}" fill="none" stroke="#ece2ce" stroke-width="3.5" stroke-linecap="round"/><path d="${borderPath(b)}" fill="none" stroke="#51483a" stroke-width="1.1" stroke-linecap="round"/>`).join('\n')}
</svg>`;
writeFileSync(new URL('../reference/map-layout.svg', import.meta.url), svg);
console.log('ok', regions.length);
