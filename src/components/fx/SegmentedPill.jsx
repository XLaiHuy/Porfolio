import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

/**
 * Reusable Segmented Pill Bar with EonSR-inspired sliding specular knob.
 * Supports ARIA tablist (arrow keys, Home/End) and filter group modes.
 */
export function SegmentedPill({
  items,
  activeId,
  onChange,
  ariaLabel,
  roleMode = 'tablist',
  size = 'md',
  className = '',
}) {
  const trackRef = useRef(null);
  const btnRefs = useRef(new Map());
  const userInteractedRef = useRef(false);

  const measureKnob = useCallback(() => {
    const track = trackRef.current;
    const activeBtn = btnRefs.current.get(activeId);
    if (!track || !activeBtn) return;

    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    track.style.setProperty('--knob-x', `${left}px`);
    track.style.setProperty('--knob-w', `${width}px`);
    track.style.setProperty('--knob-opacity', width > 0 ? '1' : '0');
  }, [activeId]);

  useLayoutEffect(() => {
    measureKnob();
    if (userInteractedRef.current) {
      const activeBtn = btnRefs.current.get(activeId);
      activeBtn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      userInteractedRef.current = false;
    }
  }, [activeId, items, measureKnob]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return undefined;

    const ro = new ResizeObserver(() => {
      measureKnob();
    });
    ro.observe(track);
    btnRefs.current.forEach((btn) => {
      if (btn) ro.observe(btn);
    });
    return () => ro.disconnect();
  }, [items, measureKnob]);

  const handleSelect = (id, focusButton = false) => {
    userInteractedRef.current = true;
    onChange(id);
    if (focusButton) {
      btnRefs.current.get(id)?.focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    if (roleMode !== 'tablist' || items.length < 2) return;
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % items.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + items.length) % items.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = items.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      handleSelect(items[nextIdx].id, true);
    }
  };

  const isTablist = roleMode === 'tablist';

  return (
    <div
      ref={trackRef}
      role={isTablist ? 'tablist' : 'group'}
      aria-label={ariaLabel}
      className={`seg-pill-track ${size === 'sm' ? 'seg-pill-sm' : ''} ${className}`.trim()}
      style={{ '--knob-x': '0px', '--knob-w': '0px', '--knob-opacity': '0' }}
    >
      <span aria-hidden="true" className="seg-pill-knob" />
      {items.map((item, idx) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              if (el) btnRefs.current.set(item.id, el);
              else btnRefs.current.delete(item.id);
            }}
            type="button"
            role={isTablist ? 'tab' : undefined}
            aria-selected={isTablist ? isActive : undefined}
            aria-pressed={!isTablist ? isActive : undefined}
            tabIndex={isTablist ? (isActive ? 0 : -1) : undefined}
            onClick={() => handleSelect(item.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`seg-pill-btn ${isActive ? 'is-active' : ''}`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
