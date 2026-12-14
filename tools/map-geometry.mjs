// Survey grid is 500 × 693, aligned with the December v2 painting. The ocean-facing
// contour is digitised in reference/arvane-coast.json, clockwise through the southern isthmus.
// Each inland route is authored once. Neighbours traverse it in opposite directions.
import { readFileSync, writeFileSync } from 'node:fs';
const shore = JSON.parse(readFileSync(new URL('../reference/arvane-coast.json', import.meta.url)));
export const VIEWBOX = { x: -55, y: 140, w: 800, h: 1120 };
const world = ([x,y]) => [+(x*1.6-55).toFixed(2), +(140+y*1120/693).toFixed(2)];
// Torreval ends at the canal. Land beyond it is scenery, outside every hit target.
const east = shore.findIndex(([x,y]) => x === 259.15 && y === 642.8);
const west = shore.findIndex(([x,y]) => x === 207.51 && y === 637.64);
if (east < 0 || west <= east) throw Error('Missing canal landings');
const channel = [shore[east], [249,641], [237,643], [225,639], [218,640], shore[west]];
const coast = [...shore.slice(0,east), ...channel, ...shore.slice(west+1)];
// Portrait screens can see past the lower edge of the painting. Continue
// the forest below the canal with the same canopy, outside the game polygons.
const terrain = shore.map(world).flatMap(([x,y]) => y === 1260 && x > 350
  ? [[x,y],[441,1273],[455,1278],[451,1290],[466,1304],[471,1321],[492,1326],
    [502,1347],[519,1355],[518,1378],[542,1407],[543,1424],[566,1436],[595,1485],
    [591,1522],[650,1600],[722,1700],[755,2300],[-135,2300],[56,1640],[101,1540],
    [113,1496],[149,1482],[152,1451],[177,1427],[191,1429],[202,1401],[218,1393],
    [222,1360],[240,1348],[232,1329],[250,1301],[246,1289],[259,1279]]
  : [[x,y]]);
const canal = channel.map(world);
const shores = {
  A:[398,98], B:[439,99], D:[425.82,193.78], E:[486,414], F:[352,538],
  G:[124.88,511.89], H:[25.35,419.93], I:[72,342], J:[193.43,301.69], K:[188,256], L:[271,177], M:[320,186],
};
const index = Object.fromEntries(Object.entries(shores).map(([id,[x,y]]) => {
  const distances = coast.map(([u,v]) => Math.hypot(x-u,y-v));
  return [id, distances.indexOf(Math.min(...distances))];
}));
const nodes = {
  N:[232,224], O:[327,222], P:[326,267], Q:[320,418], R:[370,424], C:[379,412], S:[350,509],
  T:[143,489], U:[72,442], V:[135,417], W:[254,301], X:[249,414],
  Y:[322,238], Z:[336,323], b:[373,292],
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
// Vary the length and direction of each reach on three scales. Seed by route so
// editing a distant pass never shifts the frontier along a different watershed.
function draw(ab, ...via) {
  const [a,b] = ab;
  let seed = a.charCodeAt(0) * 769 + b.charCodeAt(0);
  const random = () => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 2**32;
  function reach(p,q,depth) {
    const dx=q[0]-p[0], dy=q[1]-p[1];
    if (depth === 0 || Math.hypot(dx,dy) < 3) return [p];
    const t=.33+.34*random(), bend=(random()-.5)*.32;
    const mid=[p[0]+dx*t-dy*bend,p[1]+dy*t+dx*bend];
    return [...reach(p,mid,depth-1), ...reach(mid,q,depth-1)];
  }
  const pts = [nodes[a], ...via, nodes[b]];
  route(a,b,[...pts.slice(1).flatMap((q,i)=>reach(pts[i],q,3)),nodes[b]]);
}
nodes.a=[417,102]; draw('Ba',[428,104]); draw('aA',[406,98]);
draw('KN',[202,258],[214,247],[223,232]);
draw('NL',[243,213],[257,204],[265,190]);
draw('MO',[323,194],[335,202],[338,211]);
draw('OY',[324,232]);
draw('NY',[246,222],[265,228],[284,230],[302,236],[314,241]);
draw('YP',[323,247],[318,254],[325,260]);
// The river from the eastern divide separates Tarev from Orvane and Arenza.
draw('Pb',[341,269],[356,270],[364,278],[358,287],[367,292]);
draw('bD',[371,278],[361,258],[375,246],[378,228],[393,222],[394,209],[409,201]);
draw('bC',[377,300],[388,303],[382,315],[387,327],[380,339],[378,351],[383,363],[369,380],[374,394],[368,406]);
draw('PZ',[335,282],[332,291],[343,304],[339,316]);
draw('JW',[206,299],[218,303],[234,300]);
draw('WZ',[267,301],[284,307],[303,306],[321,317]);
draw('ZQ',[338,334],[345,347],[336,363],[331,381]);
draw('WX',[245,311],[248,324],[260,332],[246,344],[257,355],[254,367],[246,380],[251,393]);
draw('IV',[90,347],[98,355],[115,352],[120,363],[133,371],[129,380],[140,392]);
draw('VX',[155,421],[168,417],[184,424],[194,419],[209,408],[218,415],[230,410]);
draw('XQ',[266,415],[277,409],[291,420],[304,413]);
draw('QR',[332,422],[346,420],[352,427],[361,422]);
draw('CR',[376,419],[371,420]);
draw('CE',[398,417],[418,410],[427,415],[444,406],[457,408],[473,401]);
draw('RS',[356,435],[363,448],[351,461],[337,466],[349,479],[340,493]);
draw('SF',[345,516],[355,524]);
draw('ST',[324,512],[314,522],[302,520],[278,537],[255,534],[240,545],[216,527],[195,525],[190,508],[167,505],[163,493]);
draw('GT',[131,505],[140,506],[138,497]);
draw('TU',[139,472],[124,467],[126,455],[109,449],[97,453],[88,445]);
draw('UV',[86,429],[105,427],[110,420],[122,424]);
draw('UH',[53,435],[45,425],[32,420]);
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
region('mognagna','Mognagna','IJWXV',[176,355]);
region('tapira','Tapira','WZQX',[293,360]);
region('ibira','Ibira','VXQRSTU',[239,458]);
region('veldmoor','Veldmoor','ABa',[431,78]);
region('tarev','Tarev','MAaBDbPYO',[366,205]);
region('orvane','Orvane','PbCRQZ',[357,353]);
region('arenza','Arenza','bDEC',[424,354]);
region('selvara','Selvara','RCEFS',[416,461]);
region('torreval','Torreval','SFGT',[234,565]);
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
 'mognagna-sertao':['The sertão','mognagna',158,368,'place'], 'tapira-mines':['Tapira highlands','tapira',321,359,'place'],
 'upper-ibira':['Upper Ibira river','ibira',293,454,'place'], 'taua-hills':['Tauá Hills','ibira',254,472,'place'],
 strait:['Mondrath Strait',null,103,295,'sea'],
};
export const POINTS=Object.fromEntries(Object.entries(places).map(([id,[name,region,x,y,kind]])=>[id,{name,region,at:world([x,y]),kind}]));
// Local survey towns come into view beyond the original regional scale.
const localTowns = [
 ['pedra-clara','Pedra Clara','tekoku',265,207,5],
 ['santa-bruma','Santa Bruma','tekoku',294,220,8],
 ['ponte-de-cedro','Ponte de Cedro','ibicui',275,253,5],
 ['cais-do-junco','Cais do Junco','ibicui',217,264,8],
 ['passo-do-cobre','Passo do Cobre','tapira',284,343,5],
 ['alto-do-sino','Alto do Sino','tapira',302,389,8],
 ['tres-bicas','Três Bicas','mognagna',190,353,5],
 ['serra-do-linho','Serra do Linho','mognagna',197,390,8],
 ['barra-do-murici','Barra do Murici','ibira',214,448,5],
 ['lagoa-das-garcas','Lagoa das Garças','ibira',265,460,8],
 ['porto-jari','Porto Jari','ibira',292,453,5],
 ['santa-fe','Santa Fé','ibira',283,439,8],
 ['las-adelfas','Las Adelfas','arenza',423,341,5],
 ['velin','Velin','tarev',368,197,5],
 ['alderwick','Alderwick','veldmoor',428,83,5],
 ['montelune','Montelune','mondrath',169,210,5],
];
for (const [id,name,region,x,y,minZoom] of localTowns) {
 POINTS[id] = {name,region,at:world([x,y]),kind:'city',minZoom};
}
const regions=REGIONS;
const mainland = ringPoints('ABDEFGHIJKLM');
const kunasai = ringPoints('IJKNLMOYPZQRSTUV');
for (const [key,edge] of routes) {
  if (edge.between.length !== (ends.includes(edge.from) && ends.includes(key.replace(edge.from,'')) ? 1 : 2))
    throw new Error('Incorrect frontier ownership: '+key);
}
writeFileSync(new URL('../public/map/regions.json', import.meta.url), JSON.stringify({ viewBox: VIEWBOX, terrain, canal, mainland, kunasai, regions, borders: BORDERS, points: POINTS }));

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
