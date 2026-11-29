// Author 2026-11-29: the dialogue history scroll indicator is a small ball on a thin dark-cream track that blends into
// the text panel, instead of the browser's scroll bar. The native bar is hidden in CSS; the scroller keeps wheel, touch
// and keyboard scrolling. The ball can be dragged and the track clicked; both are pointer-only conveniences
// (aria-hidden), since the scroller itself stays focusable and scrollable from the keyboard.
import { h } from './dom';

const BALL = 12;

export function attachScrollBall(scroller: HTMLElement, host: HTMLElement): void {
  const ball = h('span', { class: 'scroll-ball' });
  const track = h('div', { class: 'scroll-ball-track', 'aria-hidden': 'true' }, ball);
  host.append(track);
  scroller.classList.add('has-scroll-ball');

  const update = () => {
    const max = scroller.scrollHeight - scroller.clientHeight;
    const scrollable = max > 2 && scroller.offsetParent !== null;
    track.hidden = !scrollable;
    if (!scrollable) return;
    // the track runs alongside the scroller, inside the host
    const top = scroller.offsetTop + 6;
    const height = Math.max(0, scroller.clientHeight - 12);
    track.style.top = `${top}px`;
    track.style.height = `${height}px`;
    track.style.left = `${scroller.offsetLeft + scroller.offsetWidth - 6}px`;
    ball.style.transform = `translateY(${(height - BALL) * (scroller.scrollTop / max)}px)`;
  };

  const scrollTo = (clientY: number) => {
    const r = track.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (clientY - r.top - BALL / 2) / Math.max(1, r.height - BALL)));
    scroller.scrollTop = t * (scroller.scrollHeight - scroller.clientHeight);
  };
  track.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    track.setPointerCapture(ev.pointerId);
    track.classList.add('dragging');
    scrollTo(ev.clientY);
    const move = (e: PointerEvent) => scrollTo(e.clientY);
    const up = () => { track.classList.remove('dragging'); track.removeEventListener('pointermove', move); };
    track.addEventListener('pointermove', move);
    track.addEventListener('pointerup', up, { once: true });
    track.addEventListener('pointercancel', up, { once: true });
  });

  scroller.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(scroller);
  new MutationObserver(() => requestAnimationFrame(update)).observe(scroller, { childList: true, subtree: true, characterData: true });
  window.addEventListener('resize', update);
  requestAnimationFrame(update);
}
