/* Circular & Soft View Transition helpers with reduced-motion fallback */

export function runCircularThemeTransition(event, applyChange) {
  if (
    typeof document === 'undefined' ||
    typeof document.startViewTransition !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    applyChange();
    return;
  }

  let x = window.innerWidth - 96;
  let y = 34;

  const target = event?.currentTarget;
  if (target && typeof target.getBoundingClientRect === 'function') {
    const rect = target.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  } else if (typeof event?.clientX === 'number' && typeof event?.clientY === 'number') {
    x = event.clientX;
    y = event.clientY;
  }

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const root = document.documentElement;
  root.classList.add('theme-transitioning');

  const vt = document.startViewTransition(() => {
    applyChange();
  });

  vt.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 420,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {
      // Ignore canceled transitions
    });

  vt.finished.finally(() => {
    root.classList.remove('theme-transitioning');
  });
}

export function runSoftViewTransition(applyChange) {
  if (
    typeof document === 'undefined' ||
    typeof document.startViewTransition !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    applyChange();
    return;
  }
  document.startViewTransition(() => {
    applyChange();
  });
}
