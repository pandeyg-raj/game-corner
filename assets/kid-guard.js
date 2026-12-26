// Kid guard: stops little fingers from zooming or dragging the page around,
// and puts everything back to normal size as soon as all fingers are lifted.
// Include it in <head> of every page. Add data-lock to <html> on pages that should never scroll.
(() => {
  const d = document, w = window;
  const lock = d.documentElement.hasAttribute('data-lock');

  // CSS: no pinch / double-tap zoom anywhere, no rubber-band bounce, no text selection.
  const css = d.createElement('style');
  css.textContent =
    'html{touch-action:pan-x pan-y;overscroll-behavior:none;background:#6ec3f4;-webkit-text-size-adjust:100%}' +
    'body{overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    (lock ? 'html,body{overflow:hidden;position:fixed;inset:0}' : '');
  d.head.append(css);

  // Safari ignores user-scalable=no, so block its pinch gestures directly.
  const stop = e => e.preventDefault();
  for (const t of ['gesturestart', 'gesturechange', 'gestureend']) d.addEventListener(t, stop, { passive: false });
  d.addEventListener('touchmove', e => { if (e.touches.length > 1 || (e.scale && e.scale !== 1)) e.preventDefault(); }, { passive: false });
  d.addEventListener('dblclick', stop, { passive: false });
  d.addEventListener('contextmenu', stop);

  // Put the page back when no finger is touching the screen.
  const meta = d.querySelector('meta[name="viewport"]');
  const base = meta ? meta.content : '';
  let fingers = 0, timer = 0;
  const zoomed = () => {
    const v = w.visualViewport;
    return !!v && (v.scale > 1.01 || Math.abs(v.offsetLeft) > 1 || Math.abs(v.offsetTop) > 1);
  };
  const restore = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (fingers) return;
      if (zoomed() && meta) {
        meta.content = 'width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no';
        setTimeout(() => { meta.content = base; }, 400);
      }
      if (lock && (w.scrollX || w.scrollY)) w.scrollTo(0, 0);
    }, 250);
  };
  const count = e => { fingers = e.touches ? e.touches.length : 0; if (!fingers) restore(); };
  d.addEventListener('touchstart', e => { fingers = e.touches.length; }, { passive: true, capture: true });
  d.addEventListener('touchend', count, { passive: true, capture: true });
  d.addEventListener('touchcancel', count, { passive: true, capture: true });
  w.visualViewport?.addEventListener('resize', () => { if (!fingers) restore(); });
  w.visualViewport?.addEventListener('scroll', () => { if (!fingers) restore(); });
  d.addEventListener('visibilitychange', () => { fingers = 0; restore(); });
  w.addEventListener('pageshow', () => { fingers = 0; restore(); });
})();
