import type { GameState } from '../core/types';
import { OFFMAP, type Geometry } from './map';

export interface Place {
  id: string;
  name: string;
  kind: 'city' | 'region' | 'country' | 'waterway';
  subtitle: string;
  description: string;
  aliases?: string[];
  /** Region or country whose atlas card lists this settlement. */
  area?: string;
}

// Briefings available from the first morning. Keep later outcomes in the state-aware helpers.
const descriptions = {
  capital: 'The planners put the capital where three regions meet. From the palace balcony, Lara looks straight onto Plateau Square.',
  katanai: 'The great port of Kunasai. Cargo bound for its wharves has to pass through the Mondrath Strait.',
  'vila-tamarin': 'Lara grew up in this hillside neighbourhood of Katanaí. Her mother’s street is a walk uphill from the last spot a car can reach.',
  'st-veldra': 'The other great city of Ibicuí. Katanaí unloads the cargo. The banks in the towers here finance it.',
  atiaiaba: 'Tekoku’s largest city stands where the rivers reach the north coast. The Federal University occupies a former monastery in the old town.',
  'sugar-bay': 'Once the seat of the viceroys, Sugar Bay is now the capital of Mognagna. The oldest cathedral in Kunasai still stands here.',
  'pedra-clara': 'An inland town west of Atiaiaba. The north coast is close enough for its market stalls to sell the morning catch.',
  'santa-bruma': 'A town just south of Atiaiaba. The first buses of the day take workers up to the port.',
  'ponte-de-cedro': 'A market town in northern Ibicuí. Its produce goes to the grocers of both Katanaí and St. Veldra.',
  'cais-do-junco': 'A small landing near Katanaí. Boat crews can unload here and be back on the water before the port opens.',
  'passo-do-cobre': 'A stopping place in northern Tapira. On cattle-sale days the pens fill up before the shops open.',
  'alto-do-sino': 'A hill town in southern Tapira. The Tabernacle draws families from farms too small to have a congregation of their own.',
  'tres-bicas': 'An inland market town in Mognagna. In dry months the price of a tank of water goes up on the board beside the price of grain.',
  'serra-do-linho': 'A town deep in Mognagna’s dry interior. Suppliers making the run from Sugar Bay collect orders for several villages at once.',
  'barra-do-murici': 'A river town in Ibira. The landing doubles as a waiting room for passengers with business upriver.',
  'lagoa-das-garcas': 'A small settlement in the Ibira forest. Boat pilots here give directions by the bends in the water.',
  'porto-jari': 'The pier on the upper Ibira is Porto Jari’s link to the rest of the country. At low water, passengers climb a ladder from the boat.',
  'santa-fe': 'A market boat calls at this landing. When the channel silts up, the people who use it depend on the dredging schedule.',
  'las-adelfas': 'President Tomás Arguedas grew up here. On a match day against Kunasai, football colours hang from the balconies.',
  velin: 'Chairman Edin Morav’s hometown in Tarev. From here, the frontier with Kunasai lies to the west.',
  alderwick: 'Ottilie Varn, Veldmoor’s prime minister, comes from this town on the peninsula north of Tekoku.',
  montelune: 'Hometown of Archduke Casimir III, on the Mondrath side of the western strait.',
  kunasai: 'Lara Vento’s republic on the continent of Arvane. The presidency and Congress sit in New Veldrania.',
  tekoku: 'The northern coast has close ties to the Veldran world. It also sits downstream of much of Kunasai.',
  ibicui: 'The most populous region. The wharves of Katanaí and the banks of St. Veldra account for much of the country’s business.',
  mognagna: 'Sugar Bay and the fertile coast face the gulf. Inland, unreliable rains set the terms of life in the sertão.',
  tapira: 'Cattle and grain country. The large landowners and the Tabernacle congregations each reach well beyond the regional capital.',
  ibira: 'Indigenous communities live along the rivers of the southern rainforest. Mineral concessions and river traffic bring the federal government here.',
  federation: 'A great power on Moreya, south of the continental canal. Its government has a decisive voice at the Fund.',
  zharan: 'An industrial power on Karath, across the eastern ocean. Its overseas deals often pair railway or port construction with access to minerals.',
  arenza: 'A democracy east of Kunasai. A century after the two countries fought over their border, the rivalry still fills football stadiums.',
  tarev: 'An eastern neighbour aligned with Zharan. Cartel supply routes cross its border with Kunasai.',
  veldmoor: 'A wealthy peninsula north of Tekoku, with a strong scientific establishment and close cultural ties across the border.',
  mondrath: 'The archduchy on the western strait. Ships bound for Katanaí pass its coast before they enter the gulf.',
  vassel: 'Vassel shares the western strait with Mondrath. Both countries sit on the shipping route into the gulf.',
  orvane: 'One of the countries between Kunasai and Arenza. Its government belongs to the eastern belt that looks to Zharan.',
  selvara: 'A neighbour in the eastern belt. Its ties to Zharan matter whenever Kunasai tries to put together a regional agreement.',
  cabral: 'On the southwestern side of Arvane, Cabral shares a frontier with Ibira and a border with Torreval.',
  torreval: 'Torreval holds the continental canal. Ships heading south toward the Federation pass through its locks.',
};

function briefing(id: string) {
  if (!Object.prototype.hasOwnProperty.call(descriptions, id)) throw new Error('Missing atlas briefing for ' + id);
  return descriptions[id as keyof typeof descriptions];
}

export function atlasPlaces(geo: Geometry): Place[] {
  const entries: Place[] = [];
  for (const [id, point] of Object.entries(geo.points)) {
    if (point.kind !== 'capital' && point.kind !== 'city' && id !== 'vila-tamarin') continue;
    const region = geo.regions.find(r => r.id === point.region);
    const kind = id === 'vila-tamarin' ? 'Neighbourhood' : id === 'santa-fe' ? 'River landing' : point.minZoom ? 'Town' : 'City';
    entries.push({ id, name: point.name, kind: 'city', area: point.region ?? 'kunasai', subtitle: region ? kind + ' · ' + region.name : 'Federal capital',
      description: briefing(id), aliases: id === 'st-veldra' ? ['St Veldra', 'Estuário'] : id === 'vila-tamarin' ? ['Tamarin'] : [] });
  }
  for (const shape of geo.regions) {
    entries.push({ ...shape, subtitle: shape.kind === 'region' ? 'Region of Kunasai' : 'Country · Arvane',
      description: briefing(shape.id), aliases: shape.id === 'mondrath' ? ['Mondrath', 'Archduchy of Mondrath'] : [] });
  }
  entries.push({ id: 'kunasai', name: 'Kunasai', kind: 'country', subtitle: 'Republic · Arvane', description: descriptions.kunasai });
  for (const [id, location] of Object.entries(OFFMAP)) {
    entries.push({ id, name: location.name, kind: 'country', subtitle: location.note, description: briefing(id),
      aliases: id === 'federation' ? ['Federation'] : [] });
  }
  entries.push(
    { id: 'north-quay', name: 'North Quay', kind: 'city', area: 'federation', subtitle: 'City · Arennian Federation',
      description: 'President Conrad Ashby and his ambassador to Kunasai, Lionel Pryce, both come from North Quay. So does Anselm Royce of the Fund.' },
    { id: 'saint-alder', name: 'Saint Alder', kind: 'city', area: 'federation', subtitle: 'City · Arennian Federation',
      description: 'An Arennian city where students from Kunasai go to study. Its courts also hear claims from international creditors.' },
    { id: 'meyran', name: 'Meyran', kind: 'city', area: 'zharan', subtitle: 'City · Zharan',
      description: 'Premier Daryun Kasrai and his trade envoy, Nima Sadrah, share a hometown in Zharan, across the eastern ocean from Kunasai.' },
    { id: 'ibira-river', name: 'Ibira River', aliases: ['Ibira river', 'Upper Ibira river'], kind: 'waterway', subtitle: 'River · Kunasai',
      description: 'The Ibira rises in the southern rainforest and flows north through Tapira and Ibicuí to the coast of Tekoku.' },
    { id: 'mondrath-strait', name: 'Mondrath Strait', kind: 'waterway', subtitle: 'Strait · Arvane',
      description: 'The passage between Mondrath and Vassel leads into the gulf. Cargo ships bound for Katanaí take this route.' },
  );
  return entries;
}

export function placeName(place: Place, state: GameState) {
  if (place.id === 'st-veldra' && state.flags.veldra_name_effective) return 'Estuário';
  return place.name;
}

export function placeSubtitle(place: Place, state: GameState) {
  if (place.id === 'tekoku' && state.flags.tekoku_external_jurisdiction)
    return state.flags.tekoku_external_jurisdiction === 'union' ? 'Under Mondrath jurisdiction' : 'Independent republic';
  return place.subtitle;
}
