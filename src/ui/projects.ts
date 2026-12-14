// Great-project folders on the desk (C-40, author direction 2026-11-28, docs/DECISIONS.md "Desk documents").
// Documents carry no explanations and never show effects: names, places, status and known costs only.
import type { Popup, Project } from '../content/schema';
import type { FlagValue } from '../core/types';
import { projectDrawing } from './project-drawings';
import { PROJECT_SLOTS } from '../core/control';
import { h } from './dom';
import { letterhead, type DossierPage } from './dossier';
import { bn } from './format';

export type ProjectStatus = 'Under way' | 'Paused' | 'Complete' | 'On hold' | 'Operating' | 'In planning';

const on = (v: FlagValue | undefined) => v !== undefined && v !== false && v !== 0 && v !== '';

function slotFor(p: Project, flags: Record<string, FlagValue>) {
  return PROJECT_SLOTS.find(slot => ['operating', 'awarded'].some(key => Number(flags[`project${slot}_${key}`]) === p.flag))
    ?? PROJECT_SLOTS.find(slot => Number(flags[slot === 1 ? 'great_project' : 'great_project' + slot]) === p.flag);
}

export function deskProjects(projects: Project[], flags: Record<string, FlagValue>): Project[] {
  return projects.filter(p => slotFor(p, flags) || (p.completeFlag && on(flags[p.completeFlag])))
    .sort((a,b) => (slotFor(a, flags) ?? 5) - (slotFor(b, flags) ?? 5));
}

export function projectStatus(p: Project, flags: Record<string, FlagValue>): ProjectStatus {
  if (p.completeFlag && on(flags[p.completeFlag])) return 'Complete';
  const slot = slotFor(p, flags);
  const key = 'project' + slot;
  if (Number(flags[key + '_operating']) === p.flag) return 'Operating';
  if (flags[key + '_held'] && !flags[key + '_awarded']) return 'On hold';
  if (flags[key + '_awarded']) return flags['budget.planning'] === 'cut' ? 'Paused' : 'Under way';
  if (slot && slot !== 1) return 'In planning';
  if (p.pausedFlag && on(flags[p.pausedFlag])) return 'Paused';
  return 'Under way';
}

/** Readables whose condition mentions this project (its `great_project` value or one of its own flags). */
export function projectDocuments(p: Project, readables: Popup[]): Popup[] {
  const own = [p.completeFlag, ...p.phases.map((x) => x.flag)].filter((x): x is string => !!x);
  // either the choice itself (`great_project == 6`) or the state of that project's slot in the full term (`flag.project.6`)
  const valueRe = new RegExp(`\\bgreat_project[234]?\\s*==\\s*${p.flag}\\b|\\bproject\\.${p.flag}\\b`);
  return readables.filter((r) => r.when && (valueRe.test(r.when) || own.some((f) => new RegExp(`\\b${f}\\b`).test(r.when!))));
}

const OFFICE = 'Ministry of Planning & Development';

function dashboard(p: Project, flags: Record<string, FlagValue>, label: string): DossierPage {
  return {
    tab: label,
    render: () => {
      const status = projectStatus(p, flags);
      const sheet = h('div', { class: 'sheet sheet-project' },
        letterhead(OFFICE),
        h('div', { class: `project-stamp project-stamp-${status.replace(' ', '-').toLowerCase()}` }, status),
        h('h2', { class: 'sheet-title' }, p.name),
        h('p', { class: 'sheet-sub' }, [p.region, p.site].filter(Boolean).join(' — ')));
      if (p.phases.length) {
        sheet.append(h('h3', { class: 'sheet-section' }, 'Phases'),
          h('ul', { class: 'project-phases' }, ...p.phases.map((ph) => {
            const done = status === 'Complete' || (ph.flag ? on(flags[ph.flag]) : false);
            return h('li', { class: done ? 'done' : '' }, h('span', { class: 'project-check', 'aria-hidden': 'true' }), ph.name);
          })));
      }
      const rows: [string, number][] = [];
      if (p.costOnce !== undefined) rows.push(['Once', p.costOnce]);
      if (p.costPerPeriod !== undefined) rows.push(['Per period', p.costPerPeriod]);
      if (rows.length) {
        sheet.append(h('h3', { class: 'sheet-section' }, 'Costs'),
          h('table', { class: 'budget-totals project-costs' }, h('tbody', {}, ...rows.map(([k, v]) => h('tr', {}, h('th', {}, k), h('td', {}, bn(v)))))));
      }
      const photo = h('figure', { class: 'works-photo' },
        h('div', { role: 'img', 'aria-label': p.name, style: `background-position: ${(p.flag - 1) % 2 * 100}% ${Math.floor((p.flag - 1) / 2) * 50}%` }),
        h('figcaption', {}, p.site ?? p.name));
      sheet.insertBefore(photo, sheet.querySelector('.project-stamp'));
      return h('div', { class: 'works-spread' }, projectDrawing(p), sheet);
    },
  };
}

function filed(r: Popup, tab: string): DossierPage {
  return {
    tab,
    render: () => h('div', { class: 'sheet sheet-project sheet-filed' },
      h('p', { class: 'filed-mark' }, 'Filed'),
      h('h2', { class: 'sheet-title' }, r.title ?? ''),
      r.from ? h('p', { class: 'sheet-sub' }, r.from) : '',
      h('p', { class: 'filed-text' }, r.text)),
  };
}

/** Pages of the desk folder: per project a dashboard followed by its filed documents. */
export function projectPages(list: Project[], flags: Record<string, FlagValue>, readables: Popup[]): DossierPage[] {
  const many = list.length > 1;
  return list.flatMap((p) => {
    const docs = projectDocuments(p, readables);
    return [dashboard(p, flags, many ? p.name : 'Dashboard'),
      ...docs.map((r, i) => filed(r, r.title ?? `Document ${i + 1}`))];
  });
}
