// Rest-state map: data-aligned atlas layers, hotspots, labels, markers and pan/zoom.
import { settlement } from './settlements';
import { clear, h, s } from './dom';
import { fanOut, stackPins, type Rect } from './layout';

export type Pt = [number, number];

export interface GeoShape {
  id: string;
  name: string;
  kind: 'region' | 'country';
  polygon: Pt[];
  center: Pt;
}

export interface BorderLine {
  type: 'coast' | 'internal' | 'international';
  between: string[];
  line: Pt[];
}

export interface Geometry {
  viewBox: { x: number; y: number; w: number; h: number };
  regions: GeoShape[];
  mainland: Pt[];
  terrain: Pt[];
  canal: Pt[];
  kunasai: Pt[];
  borders?: BorderLine[];
  points: Record<string, { name: string; at: Pt; region?: string | null; kind?: string }>;
}

/** Countries that are not drawn on the map get an edge chip (DECISIONS: Federation south, Zharan east). */
export const OFFMAP: Record<string, { at: Pt; name: string; note: string }> = {
  federation: { at: [740, 1105], name: 'Arennian Federation', note: 'South, beyond the canal' },
  zharan: { at: [900, 540], name: 'Zharan', note: 'Across the eastern ocean' },
};

export type MapScale = 'continent' | 'kunasai';

const linePath = (pts: Pt[]) => 'M' + pts.map(([x, y]) => `${x},${y}`).join('L');
const KUNASAI_ZOOM = 1.62;
/** public/map/sea-tile.png (1024×1024 px, painted by ChatGPT) in map units at the atlas painting's scale (1065 px ↔ 800 units). */
const SEA_TILE = { w: 769, h: 769 } as const;
// Deep blue v2 water, continuous beyond the digitised shoreline.
const SEA_MATCH = '0.50 0 0 0 0  0 0.53 0 0 0.015  0 0 0.80 0 0.046  0 0 0 1 0';
const MIN_ZOOM = 1;

export interface MarkerSpec {
  id: string;
  title: string;
  kind: string;
  /** token image id in public/map/tokens/ */
  token?: string;
  at: Pt;
  required: boolean;
  locked: boolean;
}

export interface MapToast {
  id: string;
  title?: string;
  kind: string;
  read: boolean;
  at: Pt;
}

const NATURAL_FEATURES = new Set(['mognagna-sertao', 'tapira-mines', 'upper-ibira', 'taua-hills']);
const READABLE_ICON: Record<string, string> = { reaction: '❝', note: '✎', report: '▤', incident: '!', popup: '◉' };

export interface MapCallbacks {
  onSelect(id: string, clientX: number, clientY: number): void;
  onMarker(sceneId: string, clientX: number, clientY: number): void;
  onTarget(id: string): void;
  onBackground(): void;
  onReadable(id: string, clientX: number, clientY: number): void;
  onTablet(): void;
  onDeskCase(): void;
  onDeskProject(): void;
  onScaleChange(scale: MapScale): void;
}


/** Area (map units²) and principal-axis angle (degrees, -90..90, 0 = horizontal) of a polygon. */
function shapeStats(poly: Pt[]): { area: number; angle: number } {
  let a = 0;
  for (let i = 0; i < poly.length; i++) { const [x1, y1] = poly[i]!; const [x2, y2] = poly[(i + 1) % poly.length]!; a += x1 * y2 - x2 * y1; }
  const n = poly.length, mx = poly.reduce((t, p) => t + p[0], 0) / n, my = poly.reduce((t, p) => t + p[1], 0) / n;
  let sxx = 0, syy = 0, sxy = 0;
  for (const [x, y] of poly) { sxx += (x - mx) ** 2; syy += (y - my) ** 2; sxy += (x - mx) * (y - my); }
  let angle = (0.5 * Math.atan2(2 * sxy, sxx - syy) * 180) / Math.PI;
  // only tilt clearly elongated shapes
  const l1 = (sxx + syy) / 2 + Math.sqrt(((sxx - syy) / 2) ** 2 + sxy ** 2), l2 = (sxx + syy) / 2 - Math.sqrt(((sxx - syy) / 2) ** 2 + sxy ** 2);
  if (l1 < 2.2 * Math.max(l2, 1)) angle = 0;
  if (angle > 60 || angle < -60) angle = 0; // near-vertical shapes read better horizontal
  return { area: Math.abs(a) / 2, angle };
}

const pathOf = (poly: Pt[]) => 'M' + poly.map(([x, y]) => `${x},${y}`).join('L') + 'Z';

export class MapView {
  readonly el: HTMLElement;
  private svg: SVGSVGElement;
  /** markers live in a second SVG stacked above the HTML pop-up pins */
  private markerSvg: SVGSVGElement;
  private vb: { x: number; y: number; w: number; h: number };
  private base: { x: number; y: number; w: number; h: number };
  private markerLayer: SVGGElement;
  private hotLayer: SVGGElement;
  private toastLayer: HTMLElement;
  private tooltip: HTMLElement;
  private toasts: MapToast[] = [];
  private markerAnchors: Pt[] = [];
  private markerUnit = 0;
  private readout = h('span', { class: 'atlas-readout', 'aria-hidden': 'true' });
  private zoomIn = h('button', { type: 'button', 'aria-label': 'Increase map zoom', title: 'Zoom in', onclick: () => this.zoomBy(1.35) }, '+');
  private zoomOut = h('button', { type: 'button', 'aria-label': 'Decrease map zoom', title: 'Zoom out', onclick: () => this.zoomBy(1 / 1.35) }, '−');
  private scaleButton = h('button', { class: 'atlas-scale', type: 'button',
    onclick: () => this.setView(this.view === 'political' ? 'terrain' : 'political') });
  private dismissed = new Set<string>();
  private toastEls = new Map<string, HTMLElement>();
  /** Pin centres in atlas coordinates, independent of the current camera. */
  private pinCentres = new Map<string, Pt>();
  private markerKey = '';
  private dragged = false;
  private targeting: Set<string> | null = null;
  private view: 'terrain' | 'political' = 'terrain';
  private scale: MapScale = 'continent';
  private tablet: HTMLButtonElement;
  private tabletScreen: HTMLSpanElement;
  private deskCase!: HTMLButtonElement;
  private deskProject!: HTMLButtonElement;
  private deskProjectLabel!: HTMLElement;
  /** Last measured size of the open tablet (.np-wrap) in CSS px; the resting clone is laid out at this size. */
  private deviceSize = { w: 1220, h: 790 };
  private atlasArtHref: string;
  private seaTileHref: string;
  private seaLayer: SVGGElement | null = null;

  constructor(
    readonly geo: Geometry,
    private cb: MapCallbacks,
  ) {
    this.base = this.responsivePoliticalFrame((window.innerWidth * 0.60) / Math.max(1, window.innerHeight * 0.94));
    this.vb = { ...this.base };
    this.el = h('div', { class: 'map', 'data-ui': 'map' });

    this.atlasArtHref = new URL(`${import.meta.env.BASE_URL}map/arvain-terrain-art.png`, document.baseURI).href;
    this.seaTileHref = new URL(`${import.meta.env.BASE_URL}map/sea-tile.png`, document.baseURI).href;
    this.svg = s('svg', { class: 'map-svg', preserveAspectRatio: 'xMidYMid meet', role: 'group', 'aria-label': 'Map of Arvain', tabindex: 0 });
    this.markerLayer = s('g', { class: 'markers' });
    this.markerSvg = s('svg', { class: 'map-svg marker-svg', preserveAspectRatio: 'xMidYMid meet', role: 'group', 'aria-label': 'Available scenes', 'data-ui': 'markers' },
      this.markerLayer);
    this.hotLayer = s('g', { class: 'hotspots' });
    this.toastLayer = h('div', { class: 'map-toasts', 'data-ui': 'readables' });
    this.tooltip = h('div', { class: 'map-tooltip', hidden: true });
    // The resting tablet's face is a scaled clone of the real device (setTabletPreview); empty until the app builds it.
    this.tabletScreen = h('span', { class: 'map-tablet-screen' });
    this.tablet = h('button', {
      class: 'map-tablet',
      'data-ui': 'tablet',
      type: 'button',
      'aria-label': 'Open the tablet where you left it',
      onclick: () => this.cb.onTablet(),
    },
      this.tabletScreen);
    this.build();
    // The official document case: placed on the desk by a scene (`[leave: budget]`), opened like the tablet.
    this.deskCase = h('button', { class: 'desk-case', type: 'button', hidden: true, 'data-ui': 'desk-case', 'aria-label': 'Open the budget document case', onclick: () => this.cb.onDeskCase() },
      h('span', { class: 'desk-case-clasp', 'aria-hidden': 'true' }), h('span', { class: 'desk-case-label' }, 'Budget of the Republic'));
    // The great-project folder: a manila folder on the wood above the tablet, read-only.
    this.deskProjectLabel = h('span', { class: 'desk-project-label' });
    this.deskProject = h('button', { class: 'desk-project', type: 'button', hidden: true, 'data-ui': 'desk-project', onclick: () => this.cb.onDeskProject() },
      h('span', { class: 'desk-project-tab', 'aria-hidden': 'true' }), h('span', { class: 'desk-project-clip', 'aria-hidden': 'true' }), this.deskProjectLabel);
    // Planning-display furniture on the glass: thin corner brackets (decorative, fixed to the glass, not the map).
    const glassHud = h('div', { class: 'glass-hud', 'aria-hidden': 'true' }, h('i', {}), h('i', {}), h('i', {}), h('i', {}));
    const notes = h('button', { class: 'atlas-mail', type: 'button', 'aria-label': 'Show map messages and meetings',
      'aria-pressed': 'true', title: 'Hide map messages and meetings', onclick: () => {
        this.toastLayer.hidden = !this.toastLayer.hidden;
        this.markerLayer.style.display = this.toastLayer.hidden ? 'none' : '';
        this.declutterLabels();
        notes.setAttribute('aria-pressed', String(!this.toastLayer.hidden));
        notes.title = this.toastLayer.hidden ? 'Show map messages and meetings' : 'Hide map messages and meetings';
        if (!this.toastLayer.hidden) this.solveToasts();
        this.hideTip();
      } }, s('svg', { viewBox: '0 0 24 24', width: 19, height: 19, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'aria-hidden': 'true' },
        s('rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }), s('path', { d: 'M3 6l9 7 9-7' })));
    const controls = h('div', { class: 'atlas-controls', role: 'group', 'aria-label': 'Map controls' },
      this.scaleButton, this.zoomOut, this.readout, this.zoomIn, notes);
    glassHud.append(h('span', { class: 'atlas-mode' }), h('span', { class: 'atlas-north' }, 'N',
      s('svg', { viewBox: '0 0 20 28', width: 18, height: 24 },
        s('path', { d: 'M10 1L1 26L10 20Z', fill: 'currentColor' }),
        s('path', { d: 'M10 1L19 26L10 20Z', fill: 'none', stroke: 'currentColor' }))));
    this.el.append(h('div', { class: 'desk-rail rail-top', 'aria-hidden': 'true' }),
      h('div', { class: 'desk-rail rail-bottom', 'aria-hidden': 'true' }), this.svg, this.deskCase, this.deskProject, glassHud, this.toastLayer, this.markerSvg, controls, this.tooltip, this.tablet);
    this.layoutGlass();
    new ResizeObserver(() => this.resizeFrame()).observe(this.el);
    this.applyViewBox();
    this.bindPanZoom();
    window.addEventListener('resize', () => this.resizeFrame());
  }

  /**
   * Continental fit: show the whole painted atlas (contain) and extend it sideways or vertically with sea,
   * so the glass display never reveals the painting's edge as an empty margin.
   */
  private responsivePoliticalFrame(aspect: number, glassHeight = window.innerHeight * .695) {
    const art = this.geo.viewBox;
    // Reserve space in the projected image for the mobile toolbar and overseas links.
    const compact = window.innerWidth <= 750;
    const fitW = art.w + 44;
    const fitH = compact ? 1090 * glassHeight / Math.max(180, glassHeight - 126) : 1142;
    const width = aspect >= fitW / fitH ? fitH * aspect : fitW;
    const height = width / aspect;
    return {
      x: art.x + art.w / 2 - width / 2,
      y: art.y + 548 - height / 2 + (compact ? 20 * height / glassHeight : 0),
      w: width,
      h: height,
    };
  }

  /** Measure the routed opening and the tablet bay on the same continuous walnut surface. */
  private layoutGlass() {
    const cw = this.el.clientWidth || window.innerWidth;
    const ch = this.el.clientHeight || window.innerHeight;
    const compact = cw <= 750;
    const margin = compact ? 14 : Math.max(24, Math.round(cw * .026));
    const top = compact ? 148 : Math.max(125, Math.round(ch * .135));
    const bottom = ch - (compact ? 73 : Math.max(68, Math.round(ch * .105)));
    const bay = cw <= 900 ? margin : Math.max(236, Math.min(cw * .28, 450));
    const width = cw - margin - bay;
    const st = this.el.style;
    st.setProperty('--glass-l', margin + 'px');
    st.setProperty('--glass-t', top + 'px');
    st.setProperty('--glass-w', width + 'px');
    st.setProperty('--glass-h', Math.max(1, bottom - top) + 'px');
    st.setProperty('--glass-r', compact ? '13px' : '21px');
    st.setProperty('--wood-cx', (cw - bay / 2 + 4) + 'px');
    st.setProperty('--tablet-w', Math.round(Math.min(310, bay * .75)) + 'px');
    this.el.classList.toggle('desk-narrow', cw <= 900);
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--rail-x', compact ? '14px' : Math.round(cw * .073) + 'px');
    rootStyle.setProperty('--rail-cy', compact ? '24px' : (top * .48) + 'px');
    document.documentElement.toggleAttribute('data-brail', true);
    rootStyle.setProperty('--brail-cy', ((bottom + ch) / 2) + 'px');
    rootStyle.setProperty('--brail-right', Math.round(cw * .073) + 'px');
    requestAnimationFrame(() => this.fitTabletPreview());
  }

  private resizeFrame() {
    this.layoutGlass();
    const rect = this.svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const oldZoom = this.base.w / this.vb.w;
    const centerX = this.vb.x + this.vb.w / 2;
    const centerY = this.vb.y + this.vb.h / 2;
    this.base = this.responsivePoliticalFrame(rect.width / rect.height, rect.height);
    this.vb = {
      x: centerX - this.base.w / oldZoom / 2,
      y: centerY - this.base.h / oldZoom / 2,
      w: this.base.w / oldZoom,
      h: this.base.h / oldZoom,
    };
    this.applyViewBox();
    this.pinCentres.clear();
    this.solveToasts();
  }

  private build() {
    const { x, y, w, hgt } = { ...this.base, hgt: this.base.h };
    const shapes = this.geo.regions;
    const coastLine = this.geo.terrain;
    const defs = s(
      'defs',
      {},
      s('clipPath', { id: 'survey-land' }, s('path', { d: pathOf(coastLine) })),
      s('pattern', { id: 'canopy', patternUnits: 'userSpaceOnUse', width: 186, height: 88 },
        s('image', { href: this.atlasArtHref, x: -259, y: -734, width: 800, height: 1120, preserveAspectRatio: 'none' })),
      // Mirrored 2x2 tiling: every tile edge meets its own mirror image, so no seam can show.
      s('pattern', { id: 'sea-tile', patternUnits: 'userSpaceOnUse', x: this.geo.viewBox.x, y: this.geo.viewBox.y, width: SEA_TILE.w * 2, height: SEA_TILE.h * 2 },
        ...([[1, 1, 0, 0], [-1, 1, 2, 0], [1, -1, 0, 2], [-1, -1, 2, 2]] as const).map(([sx, sy, tx, ty]) =>
          s('image', {
            href: this.seaTileHref, x: 0, y: 0, width: SEA_TILE.w, height: SEA_TILE.h, preserveAspectRatio: 'none',
            transform: `translate(${tx * SEA_TILE.w},${ty * SEA_TILE.h}) scale(${sx},${sy})`,
          }))),
      // Match the tile's colour to the atlas painting's own open water (measured means, tools/check-sea-tile.py).
      s('filter', { id: 'sea-match', x: '0', y: '0', width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB' },
        s('feColorMatrix', { type: 'matrix', values: SEA_MATCH })),
      // Graticule of the planning display: faint lines every 100 map units that zoom with the map.
      s('pattern', { id: 'planning-grid', patternUnits: 'userSpaceOnUse', x: 0, y: 0, width: 100, height: 100 },
        s('path', { d: 'M100 0 H0 V100', fill: 'none', stroke: '#c9f4ec', 'stroke-width': 0.8, 'vector-effect': 'non-scaling-stroke' })),
    );
    const sea = s('g', { class: 'sea-water', 'aria-hidden': 'true' },
      s('rect', { class: 'sea-water-fill', x, y, width: w, height: hgt, fill: 'url(#sea-tile)', filter: 'url(#sea-match)' }));
    this.seaLayer = sea;
    // The approved Arvain painting is the continuous map surface at every map scale.
    // Game hit areas and political borders stay above the artwork as separate layers.
    const atlasArt = s('image', {
      class: 'atlas-art', href: this.atlasArtHref,
      x: this.geo.viewBox.x, y: this.geo.viewBox.y,
      width: this.geo.viewBox.w, height: this.geo.viewBox.h,
      preserveAspectRatio: 'none', 'aria-hidden': 'true', 'clip-path': 'url(#survey-land)',
    });
    const southernForest = s('rect', { x: -150, y: 1259, width: 930, height: 1041,
      fill: 'url(#canopy)', 'clip-path': 'url(#survey-land)', 'aria-hidden': 'true' });
    const borders = this.geo.borders ?? [];
    const lines = (type: BorderLine['type'], cls: string, stroke: string) =>
      s('g', { class: cls, 'aria-hidden': 'true' }, ...borders.filter(b => b.type === type)
        .map(b => s('path', { d: linePath(b.line), class: stroke })));
    const terrainBorders = lines('internal', 'terrain-borders', 'border-internal');
    const politicalBorderUnderlay = lines('international', 'political-border-underlay', 'border-halo');
    const politicalBorders = lines('international', 'political-borders', 'international-border');
    const coast = s('path', { class: 'atlas-coast', d: pathOf(coastLine) });
    const canal = s('g', { class: 'canal', 'aria-hidden': 'true' },
      s('path', { d: linePath(this.geo.canal), stroke: '#063049', 'stroke-width': 7 }),
      s('path', { d: linePath(this.geo.canal), stroke: '#83dae6', 'stroke-width': 3 }));
    const foreign = s('path', { class: 'foreign-shade', 'fill-rule': 'evenodd',
      d: pathOf(coastLine) + pathOf(this.geo.kunasai) });
    const towns = s('g', { class: 'towns', 'aria-hidden': 'true' });
    for (const g of shapes) {
      const p = s('path', {
        d: pathOf(g.polygon), class: `hot hot-${g.kind}`, 'data-id': g.id,
        tabindex: 0, role: 'button', 'aria-label': g.name,
      });
      p.addEventListener('click', (ev) => this.clickShape(g.id, ev as MouseEvent));
      p.addEventListener('keydown', (ev) => this.keySelectShape(g.id, ev as KeyboardEvent, p));
      p.addEventListener('mousemove', (ev) => this.showTip(g.kind === 'region' && this.view === 'political' ? 'Kunasai — open regional map' : g.name, ev as MouseEvent));
      p.addEventListener('mouseleave', () => this.hideTip());
      this.hotLayer.append(p);
    }
    const kunasaiHot = s('g', { class: 'hot-kunasai', 'data-id': 'kunasai', tabindex: 0, role: 'button', 'aria-label': 'Inspect Kunasai' },
      s('path', { d: pathOf(this.geo.kunasai), class: 'hot-kunasai-piece' }));
    kunasaiHot.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (!this.targeting) this.selectShape('kunasai', (ev as MouseEvent).clientX, (ev as MouseEvent).clientY);
    });
    kunasaiHot.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        ev.stopPropagation();
        if (!this.targeting) {
          const bounds = kunasaiHot.getBoundingClientRect();
          this.selectShape('kunasai', bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
        }
      }
    });
    kunasaiHot.addEventListener('mousemove', (ev) => this.showTip('Kunasai — zoom in for regional detail', ev as MouseEvent));
    kunasaiHot.addEventListener('mouseleave', () => this.hideTip());
    this.hotLayer.append(kunasaiHot);
    const offmap = s('g', { class: 'offmap' });
    for (const [id, o] of Object.entries(OFFMAP)) {
      // A directional link on the glass with an arrow toward the nation beyond the map's edge.
      const w = Math.max(o.name.length, o.note.length * 0.78) * 7.4 + 34;
      const arrow = id === 'federation' ? 'M0,34 l-7,-8 h14 z' : 'M' + (w / 2 + 10) + ',0 l-9,-7 v14 z';
      const g = s('g', { class: 'offmap-token hot-offmap', 'data-id': id, transform: `translate(${o.at[0]},${o.at[1]})` },
        s('g', { class: 'offmap-token-body' },
          s('rect', { class: 'offmap-plate-shadow', x: -w / 2, y: -20, width: w, height: 44, rx: 4, transform: 'translate(0,3)' }),
          s('rect', { class: 'offmap-plate', x: -w / 2, y: -20, width: w, height: 44, rx: 4 }),
          s('rect', { class: 'offmap-plate-inlay', x: -w / 2 + 4, y: -16, width: w - 8, height: 36, rx: 2 }),
          s('path', { class: 'offmap-plate-arrow', d: arrow }),
          s('text', { class: 'offmap-plate-name', y: -1 }, o.name),
          s('text', { class: 'offmap-plate-note', y: 13 }, o.note)));
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `Inspect ${o.name}. ${o.note}`);
      g.addEventListener('click', (ev) => this.clickShape(id, ev as MouseEvent));
      g.addEventListener('keydown', (ev) => this.keySelectShape(id, ev as KeyboardEvent, g));
      offmap.append(g);
    }
    const labels = s('g', { class: 'labels' });
    for (const g of shapes) {
      if (g.kind === 'country') {
        // C-25: printed-on-the-atlas names — size follows territory, elongated countries get a gentle tilt.
        const { area, angle } = shapeStats(g.polygon);
        const size = Math.max(21, Math.min(30, 13 + Math.sqrt(area) / 12));
        const tilt = g.id === 'orvane' ? -72 : Math.max(-18, Math.min(18, angle));
        labels.append(s('text', {
          class: 'label label-country', x: g.center[0], y: g.center[1] + 4, style: `font-size: max(${size.toFixed(1)}px, calc(var(--country-min, 10px) * var(--map-unit)))`,
          transform: Math.abs(tilt) > 6 ? `rotate(${tilt.toFixed(1)} ${g.center[0]} ${g.center[1]})` : '',
        }, g.name));
      }
      else labels.append(s('text', { class: 'label label-region', x: g.center[0], y: g.center[1] + 5 }, g.name.toUpperCase()));
    }
    labels.append(s('text', { class: 'label label-national', x: 329, y: 710 }, 'KUNASAI'));
    labels.append(s('text', { class: 'label label-canal', x: 259, y: 1183 }, 'CONTINENTAL CANAL'));
    for (const [id, p] of Object.entries(this.geo.points)) {
      if (p.kind === 'capital' || p.kind === 'city' || id === 'vila-tamarin') towns.append(settlement(id, p.at));
      if (id === 'capital') {
        labels.append(
          s('g', { class: 'capital', transform: `translate(${p.at[0]},${p.at[1]})` },
            s('path', { d: 'M0,-7 L2,-2 L7,-2 L3,1.5 L4.5,7 L0,3.8 L-4.5,7 L-3,1.5 L-7,-2 L-2,-2Z' }),
            s('text', { class: 'label label-point', x: 10, y: 4 }, p.name)),
        );
      } else if (p.kind === 'city' || (p.kind === 'place' && !NATURAL_FEATURES.has(id))) {
        // Author 2026-11-30: settlements only — no names of terrain features (highlands, rivers, hills, straits, gulfs).
        labels.append(s('text', { class: 'label label-water', x: p.at[0], y: p.at[1] + 20 }, p.name));
      }
    }
    const planningGrid = s('rect', { class: 'planning-grid', x: -3000, y: -3000, width: 7000, height: 7000, fill: 'url(#planning-grid)', 'aria-hidden': 'true' });
    this.svg.append(defs, sea, southernForest, atlasArt, foreign, planningGrid, coast, canal, terrainBorders, politicalBorderUnderlay, politicalBorders, towns, this.hotLayer, offmap, labels);
    this.svg.addEventListener('click', (ev) => {
      if (this.dragged) return;
      const t = ev.target as Element;
      if (!t.closest('.hot, .hot-offmap, .marker')) this.cb.onBackground();
    });
  }

  /**
   * Show the real device on the desk: `screen` is the tablet's .np-screen (inside its .np-wrap). The whole device is
   * cloned at its real pixel size and scaled down, so the resting tablet is exactly what the player picks up.
   */
  setDeskCase(visible: boolean) {
    this.deskCase.hidden = !visible;
  }

  /** Show the great-project folder with its typed label, or hide it (null). */
  setDeskProject(label: string | null) {
    this.deskProject.hidden = label === null;
    this.deskProjectLabel.textContent = label ?? '';
    this.deskProject.setAttribute('aria-label', label ? `Open the project folder: ${label}` : 'Open the project folder');
  }

  setTabletPreview(screen: HTMLElement, scroll = 0) {
    const device = (screen.closest('.np-wrap') as HTMLElement | null) ?? screen;
    if (device.offsetWidth > 0) this.deviceSize = { w: device.offsetWidth, h: device.offsetHeight };
    const clone = device.cloneNode(true) as HTMLElement;
    for (const el of [clone, ...clone.querySelectorAll<HTMLElement>('[tabindex], [aria-live]')]) {
      el.removeAttribute('tabindex');
      el.removeAttribute('aria-live');
    }
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelector('.np-screen')?.classList.remove('is-switching');
    clone.classList.add('map-tablet-device');
    this.tabletScreen.replaceChildren(clone);
    this.fitTabletPreview();
    const cloneScreen = clone.querySelector<HTMLElement>('.np-screen');
    if (cloneScreen) cloneScreen.scrollTop = scroll;
  }

  /** Scale the cloned device to the resting tablet's width and give the tablet the device's proportions. */
  private fitTabletPreview() {
    const { w, h: hgt } = this.deviceSize;
    this.tablet.style.setProperty('--tab-ar', String(w / hgt));
    const clone = this.tabletScreen.firstElementChild as HTMLElement | null;
    if (!clone) return;
    clone.style.width = `${w}px`;
    clone.style.height = `${hgt}px`;
    clone.style.transform = `scale(${(this.tablet.offsetWidth || 300) / w})`;
  }

  setView(view: 'terrain' | 'political') {
    this.view = view;
    if (view === 'political') {
      this.vb = { ...this.base };
    } else {
      const points = this.geo.regions.filter((g) => g.kind === 'region').flatMap((g) => g.polygon);
      const minX = Math.min(...points.map(([px]) => px));
      const maxX = Math.max(...points.map(([px]) => px));
      const minY = Math.min(...points.map(([, py]) => py));
      const maxY = Math.max(...points.map(([, py]) => py));
      const zoom = Math.max(KUNASAI_ZOOM, Math.min(this.base.w / ((maxX - minX) * 1.15), this.base.h / ((maxY - minY) * 1.32)));
      const width = this.base.w / zoom;
      const height = this.base.h / zoom;
      this.vb = { x: (minX + maxX) / 2 - width / 2, y: (minY + maxY) / 2 - height / 2, w: width, h: height };
    }
    this.applyViewBox();
  }

  locate(id: string | undefined): Pt | undefined {
    if (!id) return this.geo.points.capital?.at;
    const shape = this.geo.regions.find((r) => r.id === id);
    if (shape) return shape.center;
    const p = this.geo.points[id];
    if (p) return p.at;
    const o = OFFMAP[id];
    if (o) return [o.at[0], o.at[1] - 34];
    return undefined;
  }

  setMarkers(markers: MarkerSpec[]) {
    const key = JSON.stringify(markers);
    if (key === this.markerKey) return; // unchanged: keep the drawn markers (no re-render on every refresh)
    this.markerKey = key;
    clear(this.markerLayer);
    this.markerAnchors = markers.map(m => m.at);
    this.markerUnit = 0;
    markers.forEach((m) => {
      const g = s('g', {
        class: `marker kind-${m.kind}${m.required ? ' required' : ''}${m.locked ? ' locked' : ''}`,
        tabindex: 0,
        role: 'button',
        'aria-label': m.title,
        'aria-disabled': String(m.locked),
        'data-scene': m.id,
      },
        s('g', { class: 'marker-body' },
          // The centre of the painted plinth is the geographic anchor.
          s('rect', { class: 'marker-hit', x: -26, y: -46, width: 52, height: 52 }),
          s('ellipse', { class: 'marker-shadow', cx: 2, cy: 2, rx: 22, ry: 6 }),
          s('ellipse', { class: 'pulse', cx: 0, cy: 0, rx: 24, ry: 7 }),
          s('image', { class: 'marker-art', href: 'map/markers/' + (m.token ?? (m.kind === 'crisis' ? 'crisis' : 'palace')) + '.png',
            x: -26, y: -46, width: 52, height: 52 })),
      );
      const open = (x?: number, y?: number) => {
        if (m.locked || this.dragged || this.targeting) return;
        const r = g.getBoundingClientRect();
        this.cb.onMarker(m.id, x ?? r.left + r.width / 2, y ?? r.top + r.height / 2);
      };
      g.addEventListener('click', (ev) => { ev.stopPropagation(); open((ev as MouseEvent).clientX, (ev as MouseEvent).clientY); });
      g.addEventListener('keydown', (ev) => {
        const key = (ev as KeyboardEvent).key;
        if (key === 'Enter' || key === ' ') { ev.preventDefault(); open(); }
      });
      g.addEventListener('mousemove', (ev) => this.showTip(m.locked ? `${m.title} — later` : m.title, ev as MouseEvent));
      g.addEventListener('mouseleave', () => this.hideTip());
      this.markerLayer.append(g);
    });
    this.placePieces();
    this.declutterLabels();
  }

  private placePieces() {
    const unit = (window.innerWidth <= 600 ? 0.86 : 1) / (this.screenScale() || 1);
    if (Math.abs(unit - this.markerUnit) < 0.001) return;
    this.markerUnit = unit;
    const positions = fanOut(this.markerAnchors, 57 * unit * this.base.w / this.vb.w, 0);
    Array.from(this.markerLayer.children).forEach((piece, i) => {
      const [x, y] = positions[i]!;
      piece.setAttribute('transform', 'translate(' + x + ',' + y + ') scale(' + unit + ')');
    });
  }

  private pieceRects(): Rect[] {
    const host = this.el.getBoundingClientRect();
    return Array.from(this.el.querySelectorAll('.marker-art, .offmap-token'), el => {
      const r = el.getBoundingClientRect();
      return { x: r.left - host.left - 3, y: r.top - host.top - 3, w: r.width + 6, h: r.height + 6 };
    });
  }

  setToasts(list: MapToast[]) {
    this.toasts = list.filter((t) => !this.dismissed.has(t.id));
    this.renderToasts();
  }

  /** Keep existing pins in place when another message is opened or delivered. */
  private renderToasts() {
    const ids = new Set(this.toasts.map((t) => t.id));
    for (const [id, el] of this.toastEls) {
      if (!ids.has(id)) { el.remove(); this.toastEls.delete(id); this.pinCentres.delete(id); }
    }
    let added = false;
    // many items at once: icon-only pins, titles on hover (the agenda lists them too)
    this.toastLayer.classList.toggle('compact', this.toasts.length > 6);
    for (const t of this.toasts) {
      const tip = `${t.title ?? 'Report'}${t.read ? ' (read)' : ''}`;
      const existing = this.toastEls.get(t.id);
      if (existing) {
        existing.classList.toggle('read', t.read);
        existing.dataset.tip = tip;
        continue;
      }
      // a small titled pin; click opens the paper card (App)
      const el = h('button', { class: `map-toast kind-${t.kind}${t.read ? ' read' : ''}`, 'data-id': t.id, 'data-tip': tip, 'aria-label': t.title ?? 'Report' },
        h('span', { class: 'toast-icon' }, READABLE_ICON[t.kind] ?? '◉'),
        h('span', { class: 'toast-title' }, t.title ?? 'Report'));
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.cb.onReadable(t.id.replace(/^\d+:/, ''), (ev as MouseEvent).clientX, (ev as MouseEvent).clientY);
      });
      this.toastEls.set(t.id, el);
      this.toastLayer.append(el);
      added = true;
    }
    if (added) {
      this.declutterLabels();
      this.solveToasts();
    } else if (this.pinCentres.size < this.toastEls.size) this.solveToasts();
    else this.placeToasts();
  }

  private placeToasts() {
    const glass = this.glassRect();
    for (const t of this.toasts) {
      const el = this.toastEls.get(t.id);
      const centre = this.pinCentres.get(t.id);
      if (!el || !centre) continue;
      const c = this.toScreen(centre);
      const w = el.offsetWidth, h = el.offsetHeight;
      const x = c.x - w / 2, y = c.y - h / 2;
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      const out = glass && (x < glass.x || y < glass.y || x + w > glass.x + glass.w || y + h > glass.y + glass.h);
      el.style.visibility = out ? 'hidden' : '';
    }
  }

  /** Solve new arrivals at the widest zoom so zooming out cannot collapse a cluster.
   * Panning and zooming only project those same points, just like map locations. */
  private solveToasts() {
    const glass = this.glassRect();
    if (!glass || !this.toastEls.size || this.toastLayer.hidden) return;
    const scale = this.screenScale() * this.vb.w / this.base.w;
    const ox = glass.x + glass.w / 2 - (this.base.x + this.base.w / 2) * scale;
    const oy = glass.y + glass.h / 2 - (this.base.y + this.base.h / 2) * scale;
    const project = ([x, y]: Pt): Pt => [ox + x * scale, oy + y * scale];
    const host = this.el.getBoundingClientRect();
    const obstacles = [...this.pieceRects(), ...this.labelRects()].map(({ x, y, w, h }) => {
      const [cx, cy] = project(this.toSvg(host.left + x + w / 2, host.top + y + h / 2));
      return { x: cx - w / 2, y: cy - h / 2, w, h };
    });
    const control = this.scaleButton.parentElement!.getBoundingClientRect();
    obstacles.push({ x: control.left - host.left, y: control.top - host.top, w: control.width, h: control.height });
    const pending = [];
    for (const t of this.toasts) {
      const el = this.toastEls.get(t.id)!;
      const w = el.offsetWidth, h = el.offsetHeight;
      if (!w || !h) continue;
      const fixed = this.pinCentres.get(t.id);
      if (fixed) {
        const [cx, cy] = project(fixed);
        obstacles.push({ x: cx - w / 2, y: cy - h / 2, w, h });
      } else pending.push({ id: t.id, at: project(t.at), w, h });
    }
    const positions = stackPins(pending, obstacles, 3, glass);
    pending.forEach(({ id, w, h }, i) => {
      const [x, y] = positions[i]!;
      this.pinCentres.set(id, [(x + w / 2 - ox) / scale, (y + h / 2 - oy) / scale]);
    });
    this.placeToasts();
  }

  /**
   * Keep map labels readable: national, region and country names stay where they are; place and water names shift a
   * little (screen-space search, applied as a map-unit translate) until they clear scene markers and the labels already
   * placed. Re-run after every view change because labels and markers scale differently with zoom.
   */
  private declutterLabels() {
    const texts = [...this.svg.querySelectorAll<SVGTextElement>('.labels text')];
    if (!texts.length) return;
    for (const t of texts) if (!t.classList.contains('label-country')) t.removeAttribute('transform');
    const host = this.el.getBoundingClientRect();
    const svgRect = this.svg.getBoundingClientRect();
    if (svgRect.width < 1) return;
    const unitsPerPx = this.vb.w / svgRect.width;
    const rank = (t: SVGTextElement) => t.classList.contains('label-national') ? 0 : t.classList.contains('label-region') ? 1
      : t.classList.contains('label-country') ? 2 : t.classList.contains('label-point') ? 3 : 4;
    const placed: Rect[] = [];
    placed.push(...this.pieceRects());
    const left = svgRect.left - host.left + 4;
    const right = svgRect.right - host.left - 4;
    const overlaps = (a: Rect) => a.x < left || a.x + a.w > right || placed.some((b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h);
    for (const t of texts.sort((a, b) => rank(a) - rank(b))) {
      const r = t.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      const box: Rect = { x: r.left - host.left - 2, y: r.top - host.top, w: r.width + 4, h: r.height };
      if (rank(t) <= 2 || box.x > right || box.x + box.w < left || !overlaps(box)) { placed.push(box); continue; }
      // Try nearby offsets, closest first: below, above, right, left, then further rings.
      let best: [number, number] | null = null;
      const step = box.h * 0.9;
      search: for (let ring = 1; ring <= 4; ring++) {
        for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]] as const) {
          const ox = dx * ring * Math.max(step, box.w * 0.35), oy = dy * ring * step;
          const cand = { ...box, x: box.x + ox, y: box.y + oy };
          if (!overlaps(cand)) { best = [ox, oy]; placed.push(cand); break search; }
        }
      }
      if (!best) { placed.push(box); continue; }
      t.setAttribute('transform', `translate(${best[0] * unitsPerPx},${best[1] * unitsPerPx})`);
    }
  }

  /** Screen rectangles (relative to the map element) of every map label currently drawn, so pins keep clear of them. */
  private labelRects(): Rect[] {
    const host = this.el.getBoundingClientRect();
    const rects: Rect[] = [];
    for (const t of this.svg.querySelectorAll<SVGTextElement>('text')) {
      const r = t.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      const cs = getComputedStyle(t);
      if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.15) continue;
      rects.push({ x: r.left - host.left - 2, y: r.top - host.top - 1, w: r.width + 4, h: r.height + 2 });
    }
    return rects;
  }

  /** The visible glass display (relative to the map element); pins stay inside it. */
  private glassRect(): Rect | undefined {
    const host = this.el.getBoundingClientRect();
    const r = this.svg.getBoundingClientRect();
    if (r.width < 1) return undefined;
    return { x: r.left - host.left + 4, y: r.top - host.top + 4, w: r.width - 8, h: r.height - 8 };
  }

  setTargeting(valid: string[] | null) {
    this.targeting = valid ? new Set(valid) : null;
    this.el.classList.toggle('targeting', !!valid);
    for (const el of this.svg.querySelectorAll<SVGElement>('[data-id]')) {
      el.classList.toggle('valid', !!valid && valid.includes(el.dataset.id!));
      el.setAttribute('aria-disabled', String(!!valid && !valid.includes(el.dataset.id!)));
    }
    for (const marker of this.markerSvg.querySelectorAll<SVGElement>('.marker')) {
      marker.setAttribute('aria-disabled', String(!!valid || marker.classList.contains('locked')));
    }
  }

  setSelected(id: string | null) {
    for (const el of this.svg.querySelectorAll<SVGElement>('.hot, .hot-kunasai, .offmap-token')) el.classList.toggle('selected', el.dataset.id === id);
  }

  private clickShape(id: string, ev: MouseEvent) {
    ev.stopPropagation();
    if (this.dragged) return;
    this.selectShape(id, ev.clientX, ev.clientY);
  }

  private keySelectShape(id: string, ev: KeyboardEvent, el: SVGElement) {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    ev.preventDefault();
    ev.stopPropagation();
    const bounds = el.getBoundingClientRect();
    this.selectShape(id, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
  }

  private selectShape(id: string, x: number, y: number) {
    if (this.dragged) return;
    if (this.targeting) {
      if (this.targeting.has(id)) this.cb.onTarget(id);
      return;
    }
    this.cb.onSelect(id, x, y);
  }

  private showTip(text: string, ev: MouseEvent) {
    this.tooltip.hidden = false;
    this.tooltip.textContent = text;
    const r = this.el.getBoundingClientRect();
    this.tooltip.style.left = `${ev.clientX - r.left + 14}px`;
    this.tooltip.style.top = `${ev.clientY - r.top + 14}px`;
  }

  private hideTip() {
    this.tooltip.hidden = true;
  }

  /** screen pixels per SVG unit */
  private screenScale(): number {
    return this.svg.getScreenCTM()?.a ?? 1;
  }

  toScreen([x, y]: Pt): { x: number; y: number } {
    const m = this.svg.getScreenCTM();
    const r = this.el.getBoundingClientRect();
    if (!m) return { x: 0, y: 0 };
    const pt = new DOMPoint(x, y).matrixTransform(m);
    return { x: pt.x - r.left, y: pt.y - r.top };
  }

  private toSvg(clientX: number, clientY: number): Pt {
    const m = this.svg.getScreenCTM();
    if (!m) return [0, 0];
    const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  }

  // ---------------------------------------------------------------- pan & zoom

  private applyViewBox() {
    const b = this.base;
    this.vb.w = Math.min(b.w / MIN_ZOOM, Math.max(b.w / 4, this.vb.w));
    this.vb.h = (this.vb.w * b.h) / b.w;
    if (this.vb.w > b.w) {
      this.vb.x = b.x + (b.w - this.vb.w) / 2;
      this.vb.y = b.y + (b.h - this.vb.h) / 2;
    } else {
      this.vb.x = Math.min(b.x + b.w - this.vb.w, Math.max(b.x, this.vb.x));
      this.vb.y = Math.min(b.y + b.h - this.vb.h, Math.max(b.y, this.vb.y));
    }
    this.svg.setAttribute('viewBox', `${this.vb.x} ${this.vb.y} ${this.vb.w} ${this.vb.h}`);
    this.markerSvg.setAttribute('viewBox', `${this.vb.x} ${this.vb.y} ${this.vb.w} ${this.vb.h}`);

    for (const rect of this.seaLayer?.querySelectorAll<SVGRectElement>('rect') ?? []) {
      rect.setAttribute('x', String(this.vb.x));
      rect.setAttribute('y', String(this.vb.y));
      rect.setAttribute('width', String(this.vb.w));
      rect.setAttribute('height', String(this.vb.h));
    }
    const zoom = b.w / this.vb.w;
    this.el.style.setProperty('--zoom', String(zoom));
    this.el.classList.toggle('deep-atlas', zoom >= 2.25);
    this.el.style.setProperty('--map-unit', String(1 / (this.screenScale() || 1)));
    const nextScale: MapScale = zoom >= KUNASAI_ZOOM - 1e-8 ? 'kunasai' : 'continent';
    const nextView = nextScale === 'kunasai' ? 'terrain' : 'political';
    if (nextView !== this.view) this.view = nextView;
    this.el.classList.toggle('view-political', this.view === 'political');
    this.el.classList.toggle('view-terrain', this.view === 'terrain');
    // On portrait screens the eastern plate otherwise lies beyond the SVG viewport.
    const compact = window.innerWidth <= 750;
    const unit = b.w / Math.max(1, this.svg.clientWidth);
    // Move the caption across the canal when the toolbar occupies the western sea.
    const caption = this.svg.querySelector<SVGTextElement>('.label-canal')!;
    const east = !compact && this.svg.clientWidth < 885;
    caption.setAttribute('x', east ? '393' : '259');
    caption.style.textAnchor = east ? 'start' : 'end';
    for (const plate of this.svg.querySelectorAll<SVGGElement>('.offmap-token')) {
      const id = plate.dataset.id!;
      const [ax, ay] = OFFMAP[id]!.at;
      const x = Math.min(compact ? Infinity : ax, b.x + b.w - (compact ? 69 : 100) * unit);
      const y = compact ? (id === 'zharan' ? b.y + 21 * unit : b.y + b.h - 79 * unit) : east && id === 'federation' ? 1050 : ay;
      plate.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    }
    this.placePieces();
    this.readout.textContent = zoom.toFixed(1) + '×';
    this.zoomOut.disabled = zoom <= 1.001;
    this.zoomIn.disabled = zoom >= 3.999;
    const scaleLabel = this.view === 'political' ? 'Zoom in to Kunasai' : 'Zoom out to Arvain';
    if (this.scaleButton.title !== scaleLabel) {
      this.scaleButton.title = scaleLabel;
      this.scaleButton.setAttribute('aria-label', scaleLabel);
      this.scaleButton.textContent = this.view === 'political' ? 'Kunasai ↗' : '↙ Arvain';
    }
    this.svg.setAttribute('aria-label', this.view === 'political' ? 'Continental map of Arvain' : 'Kunasai regional map');
    if (nextScale !== this.scale) {
      this.scale = nextScale;
      this.cb.onScaleChange(this.scale);
    }
    this.declutterLabels();
    this.placeToasts();
  }

  zoomBy(f: number, clientX?: number, clientY?: number) {
    const r = this.svg.getBoundingClientRect();
    const [cx, cy] = this.toSvg(clientX ?? r.left + r.width / 2, clientY ?? r.top + r.height / 2);
    const nw = Math.min(this.base.w / MIN_ZOOM, Math.max(this.base.w / 4, this.vb.w / f));
    const k = nw / this.vb.w;
    this.vb = { x: cx - (cx - this.vb.x) * k, y: cy - (cy - this.vb.y) * k, w: nw, h: this.vb.h * k };
    this.applyViewBox();
  }

  resetZoom() {
    this.vb = { ...this.base };
    this.applyViewBox();
  }

  private bindPanZoom() {
    this.el.addEventListener('wheel', (ev) => {
      const glass = this.svg.getBoundingClientRect();
      if (ev.clientX < glass.left || ev.clientX > glass.right || ev.clientY < glass.top || ev.clientY > glass.bottom) return;
      ev.preventDefault();
      this.zoomBy(ev.deltaY < 0 ? 1.15 : 1 / 1.15, ev.clientX, ev.clientY);
    }, { passive: false });
    this.svg.addEventListener('keydown', (event) => {
      if (!event.ctrlKey && !event.metaKey) return;
      const key = event.key.toLowerCase();
      if (key === '+' || key === '=' || key === 'add') {
        event.preventDefault();
        this.zoomBy(1.2);
      } else if (key === '-' || key === '_' || key === 'subtract') {
        event.preventDefault();
        this.zoomBy(1 / 1.2);
      } else if (key === '0') {
        event.preventDefault();
        this.resetZoom();
      }
    });
    let start: { x: number; y: number; vx: number; vy: number } | null = null;
    this.svg.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      this.svg.focus({ preventScroll: true });
      start = { x: ev.clientX, y: ev.clientY, vx: this.vb.x, vy: this.vb.y };
      this.dragged = false;
    });
    window.addEventListener('pointermove', (ev) => {
      if (!start) return;
      const dx = ev.clientX - start.x;
      const dy = ev.clientY - start.y;
      if (!this.dragged && Math.hypot(dx, dy) < 5) return;
      if (this.vb.w >= this.base.w / 1.001) return;
      this.dragged = true;
      this.el.classList.add('panning');
      const m = this.svg.getScreenCTM();
      const scale = m ? m.a : 1;
      this.vb.x = start.vx - dx / scale;
      this.vb.y = start.vy - dy / scale;
      this.applyViewBox();
    });
    window.addEventListener('pointercancel', () => {
      start = null;
      this.el.classList.remove('panning');
      this.dragged = false;
    });
    window.addEventListener('pointerup', () => {
      start = null;
      this.el.classList.remove('panning');
      // keep `dragged` true until the click event that follows has been seen
      setTimeout(() => (this.dragged = false), 0);
    });
  }
}
