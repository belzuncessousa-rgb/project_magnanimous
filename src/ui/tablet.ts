import { paintLara } from './lara-portrait';
import type { LaraLook } from './lara';
import type { Actor } from '../core/types';
import type { Popup } from '../content/schema';
import { accounts, photos, photoPath, type Account, type Post } from '../game/social';
import type { Edition } from '../game/game';
import { clear, h, initials, inlineMd } from './dom';
import { avatarPortraitStems, loadPortrait } from './portraits';

type SocialProfile = { kind: 'person'; id: Account } | { kind: 'publication'; id: string };
type SocialIssue = { slot: string; dateLabel: string; posts: Post[]; edition: Edition };

export type TabletApp = 'home' | 'news' | 'social' | 'codex' | 'reports';

/** Where the tablet was left: the app plus the page inside it, so the device reopens (and rests) exactly there. */
export interface TabletPage {
  app: TabletApp;
  newsIndex?: number;
  newsSlot?: string;
  storyId?: string;
  socialSlot?: string;
  socialProfile?: SocialProfile;
  socialFeedScroll?: number;
  socialFeedFocus?: number;
  reportId?: string;
  personId?: string;
  query?: string;
  scroll?: number;
}

export interface TabletReport {
  popup: Popup;
  read: boolean;
}

type CodexPerson = Actor & { age?: number; hometown?: string; partyName?: string };

export interface TabletOptions {
  edition: Edition;
  social?: SocialIssue[];
  readItems?: string[];
  onReadItems?(ids: string[]): void;
  people: CodexPerson[];
  reports: TabletReport[];
  onOpenReport(id: string): Popup | undefined;
  initialApp?: TabletApp;
  /** Restores the page within the app as well (outlet, open report, Codex search, scroll). Wins over initialApp. */
  initialPage?: TabletPage;
  footer?: string;
  closeLabel?: string;
  /** Build the device and report its screen through onAppChange without showing it (the resting tablet's face). */
  previewOnly?: boolean;
  /** The selected portrait for both Codex views. */
  laraLook?: LaraLook;
  onAppChange?(app: TabletApp, screen: HTMLElement, page: TabletPage): void;
}

const APPS: { id: Exclude<TabletApp, 'home'>; icon: string; name: string }[] = [
  { id: 'news', icon: '▤', name: 'News' },
  { id: 'social', icon: '◉', name: 'Social' },
  { id: 'codex', icon: '✣', name: 'Codex' },
  { id: 'reports', icon: '▧', name: 'Reports' },
];

export function showTablet(root: HTMLElement, options: TabletOptions): Promise<void> {
  return new Promise((resolve) => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const reports = [...options.reports];
    let closing = false;
    let currentApp: TabletApp = 'home';
    let where: TabletPage = { app: 'home' };
    const notify = () => {
      where = { ...where, app: currentApp, scroll: screen.scrollTop };
      options.onAppChange?.(currentApp, screen, where);
    };
    let closeTablet = () => {};
    const close = h('button', { class: 'np-close', 'aria-label': 'Close tablet' }, '×');
    const appNav = h('nav', { class: 'np-app-grid', 'aria-label': 'Tablet apps' });
    const screen = h('main', { class: 'np-screen', tabindex: -1, 'aria-live': 'polite' });
    const closeBottom = h('button', { class: 'np-return', onclick: () => closeTablet() }, options.closeLabel ?? 'Close tablet');
    const overlay = h('div', {
      class: 'newspaper overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Kunasai tablet', tabindex: -1,
    },
      h('section', { class: 'np-wrap' },
        h('div', { class: 'np-camera', 'aria-hidden': 'true' }, h('span', {})),
        h('header', { class: 'np-device-head' },
          h('span', { class: 'np-device-date' }, options.edition.dateLabel),
          h('span', { class: 'np-device-status', 'aria-hidden': 'true' }, h('span', {}, '●'), h('span', {}, '◔'), h('span', { class: 'np-battery' }, '')),
          close),
        h('div', { class: 'np-device-body' }, screen),
        h('footer', { class: 'np-footer' },
          options.footer ? h('span', { class: 'np-note' }, options.footer) : '',
          options.closeLabel ? closeBottom : '')));

    const read = new Set(options.readItems);
    const issues = options.social ?? [];
    const latest = issues[0];
    const newsKey = (id: string, date = options.edition.dateLabel) => 'news/' + date + '/' + id;
    const pressKey = (id: string, date = options.edition.dateLabel) => 'social/' + newsKey(id, date);
    const postKey = (slot: string, post: Post) => 'social/' + slot + '/' + post.author + '/' + post.body;
    const articles = options.edition.papers.flatMap(paper => paper.items);
    const items = {
      news: articles.map(item => newsKey(item.id)),
      social: [...(latest?.posts.map(post => postKey(latest.slot, post)) ?? []),
        ...(!latest || latest.dateLabel === options.edition.dateLabel ? articles.map(item => pressKey(item.id)) : [])],
    };
    const markRead = (app: 'news' | 'social', keys: string[]) => {
      if (options.previewOnly) return;
      const fresh = keys.filter(key => !read.has(key));
      if (!fresh.length) return;
      fresh.forEach(key => read.add(key));
      options.onReadItems?.(fresh);
      const badge = appNav.querySelector<HTMLElement>('[data-count="' + app + '"]');
      if (badge) {
        const count = items[app].filter(key => !read.has(key)).length;
        if (count) badge.textContent = String(count);
        else badge.remove();
      }
    };
    const unreadReports = () => reports.filter(({ read }) => !read).length;
    const navEntries = APPS;
    const navButtons = new Map<TabletApp, HTMLButtonElement>();
    for (const app of navEntries) {
      const button = h('button', {
        class: 'np-app-icon-button', 'data-app': app.id, 'aria-current': 'false',
        'aria-label': app.name,
        onclick: () => openApp(app.id),
      }, h('span', { class: `np-app-icon np-icon-${app.id}`, 'aria-hidden': 'true' }, h('img', { src: `tablet/apps/${app.id}.svg`, alt: '', draggable: 'false' })),
      h('span', { class: 'np-app-name' }, app.name));
      const count = app.id === 'reports' ? unreadReports() : app.id === 'news' || app.id === 'social' ? items[app.id].filter(key => !read.has(key)).length : 0;
      if (count > 0) button.append(h('span', { class: 'np-app-count', 'data-count': app.id }, String(count)));
      appNav.append(button);
      navButtons.set(app.id, button);
    }

    closeTablet = () => {
      if (closing) return;
      closing = true;
      notify();
      overlay.classList.remove('open');
      window.setTimeout(() => {
        overlay.remove();
        previousFocus?.focus();
        resolve();
      }, 350);
    };
    close.addEventListener('click', closeTablet);

    const openApp = (app: TabletApp, page?: TabletPage) => {
      currentApp = app;
      where = { app };
      for (const [id, button] of navButtons) button.setAttribute('aria-current', String(id === app));
      screen.classList.add('is-switching');
      if (app === 'home') renderHome();
      else if (app === 'news') renderNews(page?.newsIndex ?? 0, page?.storyId, page?.newsSlot);
      else if (app === 'social') {
        where.socialFeedScroll = page?.socialFeedScroll;
        where.socialFeedFocus = page?.socialFeedFocus;
        renderSocial(page?.socialSlot, page?.socialProfile);
      }
      else if (app === 'codex') renderCodex();
      else renderReports();
      screen.scrollTop = 0;
      notify();
      requestAnimationFrame(() => requestAnimationFrame(() => screen.classList.remove('is-switching')));
    };
    const renderAppBar = (id: Exclude<TabletApp, 'home'>, backToFeed?: () => void) => {
      const app = APPS.find((entry) => entry.id === id)!;
      return h('div', { class: 'np-appbar' },
        h('button', {
          class: 'np-home-back', 'aria-label': backToFeed ? 'Back to Social feed' : 'Back to home screen',
          onclick: backToFeed ?? (() => openApp('home')),
        }, '‹'),
        h('span', { class: `np-appbar-icon np-icon-${id}`, 'aria-hidden': 'true' }, h('img', { src: `tablet/apps/${id}.svg`, alt: '', draggable: 'false' })),
        h('strong', {}, app.name),
        h('span', { class: 'np-appbar-date' }, options.edition.dateLabel));
    };

    const renderHome = () => {
      clear(screen);
      screen.append(
        h('section', { class: 'np-home' },
          h('div', { class: 'np-wallpaper' },
            h('img', { class: 'np-wallpaper-flag', src: 'identity/kunasai-flag.svg', alt: '', draggable: 'false' }),
            h('div', { class: 'np-wallpaper-shade', 'aria-hidden': 'true' }),
        ),
          appNav,
        ),
      );
    };

    // ---------------------------------------------------------------- News: a newspaper reader
    const renderNews = (index: number, story?: string, slot?: string) => {
      clear(screen);
      const archived = issues.find(issue => issue.slot === slot)?.edition;
      const edition = archived ?? options.edition;
      where.newsSlot = archived ? slot : undefined;
      where.newsIndex = index;
      where.storyId = story;
      const paper = edition.papers[index];
      const page = h('section', { class: 'np-page np-app-news' });
      const bar = renderAppBar('news');
      bar.querySelector('.np-appbar-date')!.textContent = edition.dateLabel;
      if (options.social?.length) bar.append(h('button', { class: 'np-social-link', onclick: () => openApp('social') }, 'Social ↗'));
      page.append(bar);
      if (!edition.papers.length) {
        page.append(h('div', { class: 'np-empty-state' }, h('span', { 'aria-hidden': 'true' }, '▤'), h('h2', {}, 'No edition on file'),
          h('p', {}, 'Today’s newspaper is prepared when the sitting closes. Previously published articles will appear here.')));
      } else {
        const tabs = h('nav', { class: 'np-tabs np-outlets', 'aria-label': 'Publications' }, ...edition.papers.map((item, i) => h('button', {
          class: `np-tab np-outlet outlet-${item.paper.id}${i === index ? ' active' : ''}`, 'aria-current': String(i === index),
          onclick: () => { renderNews(i, undefined, slot); screen.scrollTop = 0; notify(); },
        }, h('span', { class: 'np-outlet-name' }, item.paper.name), h('small', {}, `${item.items.length} ${item.items.length === 1 ? 'story' : 'stories'}`))));
        page.append(tabs);
        if (paper) {
          markRead('news', paper.items.map(item => newsKey(item.id, edition.dateLabel)));
          const [lead, ...rest] = story ? [...paper.items.filter(i => i.id === story), ...paper.items.filter(i => i.id !== story)] : paper.items;
          page.append(h('article', { class: `np-sheet paper paper-${paper.paper.id}` },
            h('header', { class: 'np-masthead' }, h('div', { class: 'np-name' }, paper.paper.name),
              h('div', { class: 'np-dateline' }, paper.paper.tagline ? h('span', {}, paper.paper.tagline) : '', h('span', {}, edition.dateLabel))),
            lead ? h('section', { class: 'np-lead' }, h('h2', { html: inlineMd(lead.headline) }), lead.text ? h('div', { class: 'np-body', html: inlineMd(lead.text) }) : '') : '',
            rest.length ? h('section', { class: 'np-rest' }, ...rest.map((item) => h('div', { class: 'np-item' },
              h('h3', { html: inlineMd(item.headline) }), item.text ? h('div', { class: 'np-body', html: inlineMd(item.text) }) : ''))) : '',
          ));
        }
      }
      screen.append(page);
    };

    // ---------------------------------------------------------------- Social: a vertical short-post feed
    // Outlet mark (public/tablet/press-avatars/<paper-id>.svg) over the initials; the initials stay if the image fails.
    const sourceMark = (paper: { id: string; name: string }) => {
      const mark = h('span', { class: 'np-source-mark', 'aria-hidden': 'true' }, initials(paper.name));
      const image = h('img', { class: 'np-source-avatar', src: `tablet/press-avatars/${paper.id}.svg`, alt: '', draggable: 'false' });
      image.addEventListener('error', () => image.remove(), { once: true });
      mark.append(image);
      return mark;
    };
    const socialAvatar = (author: Account) => {
      const [name, , portrait] = accounts[author];
      const avatar = h('span', { class: 'np-source-mark', 'aria-hidden': 'true' }, initials(name));
      const img = h('img', { alt: '', draggable: 'false' });
      const ready = () => avatar.replaceChildren(img);
      if (portrait) loadPortrait(img, avatarPortraitStems(portrait), ready);
      else {
        img.className = 'np-local-face';
        img.addEventListener('load', ready, { once: true });
        img.src = 'tablet/social/' + author + '.webp';
      }
      return avatar;
    };
    const profileButtons = '.np-profile-link, .np-profile-avatar';
    const profileButton = (profile: SocialProfile, name: string, avatar?: HTMLElement, label = name) => {
      if (where.socialProfile?.kind === profile.kind && where.socialProfile.id === profile.id) {
        return avatar ?? h('span', { class: 'np-account-name' }, label);
      }
      return h('button', {
        class: avatar ? 'np-profile-avatar' : 'np-profile-link np-account-name',
        'aria-label': 'View profile for ' + (avatar ? name : label),
        onclick: (event: Event) => {
          if (!where.socialProfile) {
            where.socialFeedScroll = screen.scrollTop;
            where.socialFeedFocus = [...screen.querySelectorAll(profileButtons)].indexOf(event.currentTarget as HTMLElement);
          }
          renderSocial(where.socialSlot, profile);
          screen.scrollTop = 0;
          screen.querySelector<HTMLElement>('.np-profile-header h1')?.focus({ preventScroll: true });
          notify();
        },
      }, avatar ?? label);
    };
    const personalPost = ({ author, body, photo, reply }: Post, date?: string, replyingTo?: Account) => {
      const [name, handle] = accounts[author];
      const profile = { kind: 'person', id: author } as const;
      return h('article', { class: 'np-personal by-' + author }, profileButton(profile, name, socialAvatar(author)),
        h('div', { class: 'np-post-content' },
          h('div', { class: 'np-post-source' }, profileButton(profile, name),
            h('span', { class: 'np-handle' }, '@' + handle), date && h('span', { class: 'np-source-label' }, date)),
          replyingTo && h('p', { class: 'np-reply-context' }, 'Reply to ',
            profileButton({ kind: 'person', id: replyingTo }, accounts[replyingTo][0], undefined, '@' + accounts[replyingTo][1])),
          h('p', { class: 'np-caption' }, body),
          photo && h('img', { class: 'np-photo', src: photoPath(photo), alt: photos[photo], loading: 'lazy' }),
          reply && h('div', { class: 'np-reply' },
            profileButton({ kind: 'person', id: reply[0] }, accounts[reply[0]][0], socialAvatar(reply[0])),
            h('span', {}, profileButton({ kind: 'person', id: reply[0] }, accounts[reply[0]][0], undefined, '@' + accounts[reply[0]][1]), ' ', reply[1]))));
    };
    const pressPosts = (edition: Edition, slot?: string) => edition.papers.flatMap(({ paper, items }, paperIndex) =>
      items.map(item => ({ paper, item, paperIndex, date: edition.dateLabel, slot })));
    const pressPost = ({ paper, item, paperIndex, date, slot }: ReturnType<typeof pressPosts>[number]) => {
      const profile = { kind: 'publication', id: paper.id } as const;
      return h('article', { class: 'np-post src-' + paper.id },
        profileButton(profile, paper.name, sourceMark(paper)),
        h('div', { class: 'np-post-content' },
          h('div', { class: 'np-post-source' }, profileButton(profile, paper.name),
            h('span', { class: 'np-source-dot', 'aria-hidden': 'true' }, '·'), h('span', { class: 'np-source-label' }, date)),
          h('h2', { html: inlineMd(item.post ?? item.headline) }),
          h('p', { class: 'np-post-link-only' },
            h('button', { class: 'np-post-open', onclick: () => {
              openApp('news', { app: 'news', newsIndex: paperIndex, storyId: item.id, newsSlot: slot });
              screen.querySelector<HTMLElement>('.np-home-back')?.focus({ preventScroll: true });
            } }, 'Read in the paper')),
        ),
      );
    };
    const renderProfile = (profile: SocialProfile, feed: HTMLElement) => {
      if (profile.kind === 'person') {
        const [name, handle] = accounts[profile.id];
        feed.append(h('header', { class: 'np-profile-header np-person-profile' }, socialAvatar(profile.id),
          h('div', {}, h('h1', { tabindex: -1 }, name), h('span', { class: 'np-handle' }, '@' + handle))));
        const keys: string[] = [];
        for (const issue of issues) {
          for (const post of issue.posts) {
            if (post.author === profile.id) {
              feed.append(personalPost(post, issue.dateLabel));
              keys.push(postKey(issue.slot, post));
            }
            if (post.reply?.[0] === profile.id) {
              feed.append(personalPost({ author: profile.id, body: post.reply[1] }, issue.dateLabel, post.author));
            }
          }
        }
        markRead('social', keys);
      } else {
        const current = pressPosts(options.edition);
        const currentIssue = issues.find(issue => issue.dateLabel === options.edition.dateLabel);
        const history = issues.flatMap(issue => issue === currentIssue ? current : pressPosts(issue.edition, issue.slot));
        if (!currentIssue) history.unshift(...current);
        const posts = history.filter(({ paper }) => paper.id === profile.id);
        const paper = posts[0]?.paper;
        if (!paper) return;
        feed.append(h('header', { class: 'np-profile-header src-' + paper.id }, sourceMark(paper),
          h('h1', { tabindex: -1 }, paper.name)));
        feed.append(...posts.map(pressPost));
        markRead('social', posts.map(({ item, date }) => pressKey(item.id, date)));
      }
    };
    const renderSocial = (slot?: string, profile?: SocialProfile) => {
      clear(screen);
      const issue = issues.find(entry => entry.slot === slot) ?? latest;
      where.socialSlot = issue?.slot;
      where.socialProfile = profile;
      const page = h('section', { class: 'np-page np-social' });
      const backToFeed = () => {
        const { socialFeedScroll = 0, socialFeedFocus } = where;
        where = { app: 'social' };
        renderSocial(issue?.slot);
        screen.scrollTop = socialFeedScroll;
        const source = socialFeedFocus === undefined ? undefined : screen.querySelectorAll<HTMLElement>(profileButtons)[socialFeedFocus];
        (source ?? screen.querySelector<HTMLElement>('.np-home-back'))?.focus({ preventScroll: true });
        notify();
      };
      const bar = renderAppBar('social', profile ? backToFeed : undefined);
      page.append(bar);
      const feed = h('div', { class: 'np-posts' });
      if (profile) {
        bar.querySelector('.np-appbar-date')?.remove();
        renderProfile(profile, feed);
        if (feed.childElementCount) {
          page.append(feed);
          screen.append(page);
          return;
        }
        renderSocial(slot);
        return;
      }
      if (issue && issues.length > 1) {
        bar.querySelector('.np-appbar-date')?.remove();
        const dates = h('select', { class: 'np-social-date', 'aria-label': 'Browse personal posts by date' },
          ...issues.map((entry, i) => h('option', { value: entry.slot }, (i === 0 ? 'Latest · ' : '') + entry.dateLabel)));
        dates.value = issue.slot;
        dates.onchange = () => {
          where = { app: 'social' };
          renderSocial(dates.value);
          screen.scrollTop = 0;
          screen.querySelector<HTMLSelectElement>('.np-social-date')?.focus();
          notify();
        };
        bar.append(dates);
      }
      const posts = !issue || (issue === latest && issue.dateLabel === options.edition.dateLabel)
        ? pressPosts(options.edition) : [];
      markRead('social', [...(issue?.posts.map(post => postKey(issue.slot, post)) ?? []), ...posts.map(({ item }) => pressKey(item.id))]);
      const personal = (issue?.posts ?? []).map(post => personalPost(post));
      const press = posts.map(pressPost);
      for (let i = 0; i < Math.max(personal.length, press.length); i++) {
        if (personal[i]) feed.append(personal[i]!);
        if (press[i]) feed.append(press[i]!);
      }
      if (feed.childElementCount) page.append(feed);
      else page.append(h('div', { class: 'np-empty-state' }, h('span', { 'aria-hidden': 'true' }, '◉'), h('h2', {}, 'The feed is quiet'),
        h('p', {}, 'Press posts appear here alongside the newspaper edition.')));
      screen.append(page);
    };

    // ---------------------------------------------------------------- Codex: a two-pane reference library
    const portraitImage = (person: Actor, cls: string) => {
      const fallback = h('span', {}, initials(person.name));
      const avatar = h('span', { class: cls, 'aria-hidden': 'true' }, fallback);
      if (person.id === 'lara' && options.laraLook) {
        const canvas = h('canvas');
        paintLara(canvas, options.laraLook).then(() => avatar.replaceChildren(canvas)).catch(() => {
          const image = h('img', { alt: '' });
          avatar.append(image);
          loadPortrait(image, avatarPortraitStems('lara'), () => fallback.remove());
        });
      } else if (person.portrait) {
        const image = h('img', { alt: '', loading: 'lazy' });
        avatar.append(image);
        loadPortrait(image, avatarPortraitStems(person.portrait), () => fallback.remove());
      }
      return avatar;
    };
    const renderCodex = () => {
      clear(screen);
      const page = h('section', { class: 'np-page np-codex' });
      page.append(renderAppBar('codex'));
      if (!options.people.length) {
        page.append(h('div', { class: 'np-empty-state' }, h('span', { 'aria-hidden': 'true' }, '✣'), h('h2', {}, 'Your Codex is ready'),
          h('p', {}, 'People appear here as you meet them.')));
        screen.append(page);
        return;
      }
      const people = [...options.people].sort((a, b) => a.name.localeCompare(b.name));
      const detail = h('article', { class: 'np-codex-detail', 'aria-live': 'polite' });
      const showPerson = (person: CodexPerson) => {
        where.personId = person.id;
        for (const b of list.querySelectorAll<HTMLElement>('.np-person-entry')) b.setAttribute('aria-current', String(b.dataset.id === person.id));
        clear(detail);
        detail.append(
          portraitImage(person, 'np-codex-portrait'),
          h('div', { class: 'np-codex-card' },
            h('div', { class: 'np-page-kicker' }, 'Codex'),
            h('h1', {}, person.name),
            person.role ? h('p', { class: 'np-codex-role' }, person.role) : '',
            h('dl', { class: 'np-codex-facts' },
              ...[['Age at inauguration', person.age], ['Hometown', person.hometown], ['Party', person.partyName]]
                .flatMap(([label, value]) => value ? [h('dt', {}, String(label)), h('dd', {}, String(value))] : [])),
          ));
      };
      const search = h('input', { class: 'np-search', type: 'search', placeholder: 'Search people', 'aria-label': 'Search people' });
      const entries = people.map((person) => h('button', {
        class: 'np-person-entry', 'data-id': person.id, 'aria-current': 'false',
        onclick: () => { showPerson(person); notify(); },
      }, portraitImage(person, 'np-person-portrait'), h('span', {}, h('strong', {}, person.name), person.role ? h('small', {}, person.role) : '')));
      const list = h('div', { class: 'np-person-list', role: 'list' }, ...entries);
      const empty = h('p', { class: 'np-search-empty', hidden: true }, 'No matching people.');
      const applyQuery = () => {
        const query = search.value.trim().toLocaleLowerCase();
        where.query = search.value;
        search.setAttribute('value', search.value); // keeps the text in the resting device's mirrored copy
        for (const entry of entries) entry.hidden = !(entry.textContent ?? '').toLocaleLowerCase().includes(query);
        empty.hidden = entries.some((entry) => !entry.hidden);
      };
      search.addEventListener('input', () => { applyQuery(); notify(); });
      if (where.query) { search.value = where.query; applyQuery(); }
      page.append(h('div', { class: 'np-codex-body' },
        h('aside', { class: 'np-codex-index' }, search, list, empty),
        detail));
      screen.append(page);
      showPerson(people.find((p) => p.id === where.personId) ?? people.find((p) => p.id !== 'lara') ?? people[0]!);
    };

    // ---------------------------------------------------------------- Reports: an inbox of formal documents
    const reportDocument = (popup: Popup) => h('div', { class: 'np-report-document' },
      h('div', { class: 'np-report-letterhead' },
        h('img', { src: 'identity/kunasai-arms.svg', alt: '' }),
        h('span', {}, 'Republic of Kunasai'), h('span', {}, 'Office of the Presidency')),
      h('div', { class: 'np-page-kicker' }, 'Official report'), h('h1', {}, popup.title ?? 'Official report'),
      popup.from ? h('div', { class: 'np-report-from' }, `From ${popup.from}`) : '',
      h('div', { class: 'np-report-text' }, popup.text));
    const openReport = (id: string) => {
      // The resting face only shows the report; opening (and marking read) happens on the real device.
      const popup = options.previewOnly ? reports.find((r) => r.popup.id === id)?.popup : options.onOpenReport(id);
      if (!popup) return;
      const item = reports.find((report) => report.popup.id === id);
      if (item) item.read = true;
      const count = appNav.querySelector<HTMLElement>('[data-count="reports"]');
      if (count) {
        count.textContent = String(unreadReports());
        count.hidden = unreadReports() === 0;
      }
      renderReports(id);
    };
    const renderReports = (openId?: string) => {
      clear(screen);
      where.reportId = openId;
      const page = h('section', { class: 'np-page np-reports' });
      page.append(renderAppBar('reports'));
      if (!reports.length) {
        page.append(h('div', { class: 'np-empty-state' }, h('span', { 'aria-hidden': 'true' }, '▧'), h('h2', {}, 'No reports on file'),
          h('p', {}, 'Official reports will be collected here when they arrive.')));
        screen.append(page);
        return;
      }
      const open = reports.find((r) => r.popup.id === openId)?.popup;
      page.append(h('div', { class: 'np-reports-body' },
        h('nav', { class: 'np-report-list', 'aria-label': `Official reports, ${unreadReports()} unread` },
          ...reports.map(({ popup, read }) => h('button', {
            class: `np-report-row${read ? ' is-read' : ''}`, 'aria-current': String(popup.id === openId),
            onclick: () => { openReport(popup.id); screen.scrollTop = 0; notify(); },
          }, h('span', { class: 'np-report-state', 'aria-hidden': 'true' }),
          h('span', { class: 'np-report-copy' }, h('strong', {}, popup.title ?? 'Official report'), popup.from ? h('small', {}, popup.from) : '')))),
        h('article', { class: 'np-report-reader' }, open ? reportDocument(open)
          : h('div', { class: 'np-report-placeholder' }, h('img', { src: 'identity/kunasai-arms.svg', alt: '' }), h('p', {}, 'Choose a report to read it.')))));
      screen.append(page);
    };

    closeBottom.addEventListener('click', closeTablet);
    overlay.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { event.preventDefault(); closeTablet(); return; }
      if (event.key !== 'Tab') return;
      const items = [...overlay.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled)')];
      const first = items[0];
      const last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    });
    if (!options.previewOnly) root.append(overlay);
    const start = options.initialPage ?? { app: options.initialApp ?? 'home' };
    openApp(start.app, start);
    if (start.app === 'reports' && start.reportId && reports.some((r) => r.popup.id === start.reportId)) openReport(start.reportId);
    if (start.app === 'codex' && (start.query || start.personId)) {
      where.query = start.query;
      where.personId = start.personId;
      renderCodex();
    }
    // Scroll after the overlay has laid out.
    if (start.scroll) requestAnimationFrame(() => { screen.scrollTop = start.scroll ?? 0; });
    notify();
    if (options.previewOnly) { resolve(); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      overlay.classList.add('open');
        const initialFocus = start.app === 'home'
          ? screen.querySelector<HTMLElement>('.np-app-icon-button')
          : screen.querySelector<HTMLElement>('.np-home-back, .np-tab, .np-report-row, .np-person-entry');
        (initialFocus ?? close).focus();
    }));
  });
}
