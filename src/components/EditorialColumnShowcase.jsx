import { useEffect, useState, useRef, useCallback, useMemo, forwardRef } from 'react';
import '../styles/editorial.css';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function DiagonalArrowIcon({ className, style }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M3.5 3.5L12.5 12.5M12.5 12.5V5.2M12.5 12.5H5.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function AsteriskCursorSvg({ className, style }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g fill="currentColor">
        <rect x="12.1" y="2.5" width="3.8" height="23" rx="0.4" />
        <rect
          x="12.1"
          y="2.5"
          width="3.8"
          height="23"
          rx="0.4"
          transform="rotate(60 14 14)"
        />
        <rect
          x="12.1"
          y="2.5"
          width="3.8"
          height="23"
          rx="0.4"
          transform="rotate(120 14 14)"
        />
      </g>
    </svg>
  );
}

export const DEFAULT_SHOWCASE_SECTIONS = [
  {
    id: 'food',
    labelTop: 'FOOD',
    labelBottom: 'DELIVERY',
    description:
      'Restaurant meals, cloud kitchens, multi-cuisine discovery. Order your favourites with live tracking, online payments, and doorstep delivery across Dubai, Oman, UK & Singapore.',
    backgroundImage:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&h=1200&fit=crop',
    thumbnailImage:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop',
    objectPosition: 'center center',
  },
  {
    id: 'grocery',
    labelTop: 'GROCERY &',
    labelBottom: 'FRESH PRODUCE',
    description:
      'Daily groceries, fresh vegetables, fruits, dairy essentials. Retail and wholesale orders with factory bulk purchasing — all delivered fresh to your door.',
    backgroundImage:
      'https://images.unsplash.com/photo-1543168256-418811576931?w=1600&h=1200&fit=crop',
    thumbnailImage:
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=400&fit=crop',
    objectPosition: 'center 55%',
  },
  {
    id: 'daily',
    labelTop: 'RIVO',
    labelBottom: 'DAILY',
    description:
      'Daily milk, bread, eggs, fruits and vegetables. Recurring subscriptions with scheduled morning deliveries and custom plans for your everyday essentials.',
    backgroundImage:
      'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1600&h=1200&fit=crop',
    thumbnailImage:
      'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400&h=400&fit=crop',
    objectPosition: 'center center',
  },
  {
    id: 'parcel',
    labelTop: 'PARCEL &',
    labelBottom: 'COURIER',
    description:
      'On-demand parcel delivery, bike-based couriers, scheduled pickups. Multi-stop bookings with live parcel tracking across the city.',
    backgroundImage:
      'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1600&h=1200&fit=crop',
    thumbnailImage:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=400&fit=crop',
    objectPosition: 'center 45%',
  },
  {
    id: 'cargo',
    labelTop: 'CARGO &',
    labelBottom: 'TRANSPORTATION',
    description:
      'Three-wheelers, mini-trucks, full trucks, refrigerated vehicles. Multi-stop cargo transportation, scheduled freight, and custom quotations for commercial logistics.',
    backgroundImage:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&h=1200&fit=crop',
    thumbnailImage:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=400&fit=crop',
    objectPosition: 'center center',
  },
  {
    id: 'b2b',
    labelTop: 'BUSINESS &',
    labelBottom: 'COMMERCIAL',
    description:
      'B2B deliveries, wholesale transportation, factory logistics. Commercial cargo movement, bulk goods, and retailer-supplier deliveries at scale.',
    backgroundImage:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&h=1200&fit=crop',
    thumbnailImage:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&h=400&fit=crop',
    objectPosition: 'center 50%',
  },
];

export const EditorialColumnShowcase = forwardRef(function EditorialColumnShowcase(
  {
    brandName = 'RIVO',
    taglineTop = 'One Platform',
    taglineBottom = 'Everything Delivered',
    headlineTop = 'FOOD, GROCERIES',
    headlineBottom = '& LOGISTICS',
    ctaLabel = 'EXPLORE SERVICES',
    scrollHintLabel = 'Next service',
    sections = DEFAULT_SHOWCASE_SECTIONS,
    activeId: controlledActiveId,
    defaultActiveId = null,
    onActiveChange,
    showCustomCursor = true,
    className,
    autoCycle = true,
    cycleDuration = 3500,
    ...rest
  },
  forwardedRef
) {
  const [mounted, setMounted] = useState(false);
  const [uncontrolledActiveId, setUncontrolledActiveId] = useState(defaultActiveId);
  const [hoveredId, setHoveredId] = useState(null);
  const [leavingId, setLeavingId] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100, visible: false });
  const [cursorPressed, setCursorPressed] = useState(false);

  const stageRef = useRef(null);
  const leaveTimerRef = useRef(null);
  const cycleTimerRef = useRef(null);

  const setMergedRef = useCallback(
    (node) => {
      stageRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [forwardedRef]
  );

  const activeId =
    controlledActiveId !== undefined ? controlledActiveId : uncontrolledActiveId;

  const updateActiveId = useCallback(
    (nextId) => {
      if (controlledActiveId === undefined) {
        setUncontrolledActiveId(nextId);
      }
      onActiveChange?.(nextId);
    },
    [controlledActiveId, onActiveChange]
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
      if (cycleTimerRef.current !== null) {
        window.clearTimeout(cycleTimerRef.current);
      }
    };
  }, []);

  const safeSections = sections.length > 0 ? sections : DEFAULT_SHOWCASE_SECTIONS;
  const colCount = safeSections.length;
  const activeIndex = safeSections.findIndex((s) => s.id === activeId);
  const activeSection = activeIndex >= 0 ? safeSections[activeIndex] : null;
  const isExpanded = activeSection !== null;

  const getNextSectionId = useCallback(
    (currentIdx) => safeSections[(currentIdx + 1) % colCount].id,
    [safeSections, colCount]
  );

  // Auto-cycle: when expanded, advance to next section every cycleDuration ms
  useEffect(() => {
    if (!autoCycle || !isExpanded) return;

    cycleTimerRef.current = window.setTimeout(() => {
      const nextId = getNextSectionId(activeIndex);
      updateActiveId(nextId);
    }, cycleDuration);

    return () => {
      if (cycleTimerRef.current) {
        window.clearTimeout(cycleTimerRef.current);
      }
    };
  }, [autoCycle, isExpanded, activeIndex, cycleDuration, getNextSectionId, updateActiveId]);

  // No auto-start: start in idle (all columns visible)

  const handleColumnEnter = useCallback(
    (id) => {
      if (isExpanded) return;
      setHoveredId(id);
    },
    [isExpanded]
  );

  const handleGridLeave = useCallback(() => {
    if (isExpanded) return;
    setHoveredId(null);
  }, [isExpanded]);

  const handleSelectSection = useCallback(
    (id) => {
      updateActiveId(id);
      setHoveredId(id);
      setLeavingId(null);
    },
    [updateActiveId]
  );

  const handleCollapse = useCallback(() => {
    updateActiveId(null);
  }, [updateActiveId]);

  const handleExploreClick = useCallback(
    (e) => {
      e.stopPropagation();
      if (!activeSection) {
        handleSelectSection(safeSections[0].id);
      } else {
        handleSelectSection(getNextSectionId(activeIndex));
      }
    },
    [activeSection, activeIndex, safeSections, handleSelectSection, getNextSectionId]
  );

  const handleNextStory = useCallback(
    (e) => {
      e.stopPropagation();
      if (activeIndex >= 0) {
        handleSelectSection(getNextSectionId(activeIndex));
      }
    },
    [activeIndex, handleSelectSection, getNextSectionId]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!isExpanded) return;
      if (e.key === 'Escape') {
        updateActiveId(null);
      } else if (e.key === 'ArrowRight') {
        handleSelectSection(getNextSectionId(activeIndex));
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (activeIndex + colCount - 1) % colCount;
        handleSelectSection(safeSections[prevIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isExpanded,
    activeIndex,
    colCount,
    safeSections,
    updateActiveId,
    handleSelectSection,
    getNextSectionId,
  ]);

  const handlePointerMove = useCallback(
    (e) => {
      if (!showCustomCursor || e.pointerType !== 'mouse' || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      setCursorPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        visible: true,
      });
    },
    [showCustomCursor]
  );

  const handlePointerLeave = useCallback(() => {
    setCursorPos((prev) => ({ ...prev, visible: false }));
    setCursorPressed(false);
    handleGridLeave();
  }, [handleGridLeave]);

  const getClipPath = (idx, id) => {
    const colWidth = 100 / colCount;
    const leftPct = idx * colWidth;
    const rightPct = (colCount - 1 - idx) * colWidth;

    // Expanded: active section fills entire stage, others hidden
    if (activeId === id) {
      return 'inset(0% 0% 0% 0%)';
    }
    if (activeId && activeId !== id) {
      return `inset(100% ${rightPct}% 0% ${leftPct}%)`;
    }

    // Idle state: each column shows its own photo in its column slot
    // The clip reveals only this column's band of the full-width image
    if (hoveredId === id) {
      return `inset(0% ${rightPct}% 0% ${leftPct}%)`;
    }
    if (leavingId === id) {
      return `inset(0% ${rightPct}% 100% ${leftPct}%)`;
    }

    // Default idle: show each photo within its column band
    return `inset(0% ${rightPct}% 0% ${leftPct}%)`;
  };

  return (
    <section
      ref={setMergedRef}
      className={cn('editorial-stage', showCustomCursor && 'custom-cursor', className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={() => setCursorPressed(true)}
      onPointerUp={() => setCursorPressed(false)}
      aria-label={`${brandName} interactive services showcase`}
      {...rest}
    >
      {/* Full-bleed Clipped Photo Layers */}
      {safeSections.map((section, idx) => {
        const isActive = activeId === section.id;
        const isHovered = !isExpanded && hoveredId === section.id;
        const revealDelay = `${idx * 120}ms`;
        return (
          <div
            key={section.id}
            aria-hidden="true"
            className={cn(
              'editorial-photo-layer',
              isActive ? 'z-active' : isHovered ? 'z-hover' : 'z-idle',
              mounted && 'reveal'
            )}
            style={{
              clipPath: getClipPath(idx, section.id),
              transitionDelay: revealDelay,
            }}
          >
            <img
              src={section.backgroundImage}
              alt=""
              className="editorial-photo"
              style={{
                objectPosition: section.objectPosition ?? 'center center',
                transform: isActive ? 'scale(1)' : 'scale(1.03)',
              }}
            />
            {/* Hover brightness overlay in idle state */}
            {!isExpanded && isHovered && (
              <div className="editorial-hover-overlay" />
            )}
          </div>
        );
      })}

      {/* Editorial Legibility Scrim */}
      <div
        aria-hidden="true"
        className="editorial-scrim"
        style={{ opacity: isExpanded ? 1 : 0 }}
      />

      {/* Vertical Grid Dividers */}
      <div
        aria-hidden="true"
        className="editorial-dividers"
        style={{ opacity: isExpanded ? 0 : 1 }}
      >
        {safeSections.slice(1).map((section, i) => (
          <div
            key={section.id}
            className="editorial-divider"
            style={{ left: `${((i + 1) * 100) / colCount}%` }}
          />
        ))}
      </div>

      {/* Interactive Column Hit Areas */}
      {!isExpanded && (
        <div
          className="editorial-hit-grid"
          style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
          role="list"
        >
          {safeSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onMouseEnter={() => handleColumnEnter(section.id)}
              onFocus={() => handleColumnEnter(section.id)}
              onClick={() => handleSelectSection(section.id)}
              aria-label={`${section.labelTop} ${section.labelBottom}`}
              className="editorial-hit-area"
            />
          ))}
        </div>
      )}

      {/* Expanded Backdrop Click-to-Collapse */}
      {isExpanded && (
        <button
          type="button"
          onClick={handleCollapse}
          aria-label="Return to overview"
          className="editorial-backdrop"
        />
      )}

      {/* Top Chrome Overlay */}
      <header className={cn('editorial-chrome', isExpanded && 'expanded')}>
        {/* Brand */}
        <button
          type="button"
          onClick={handleCollapse}
          aria-label={`${brandName} overview`}
          className="editorial-brand"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(6px)',
          }}
        >
          <span className="editorial-brand-text">{brandName}</span>
        </button>

        {/* Tagline */}
        <p
          className="editorial-tagline"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(6px)',
          }}
        >
          {taglineTop}
          <br />
          {taglineBottom}
        </p>

        {/* Headline */}
        <div className="editorial-headline-wrap">
          <h2 className="editorial-headline">
            <span className="editorial-headline-line">
              <span
                className="editorial-headline-inner"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(24%)',
                }}
              >
                {headlineTop}
              </span>
            </span>
            <span className="editorial-headline-line">
              <span
                className="editorial-headline-inner"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(24%)',
                }}
              >
                {headlineBottom}
              </span>
            </span>
          </h2>
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={handleExploreClick}
          className={cn('editorial-cta', isExpanded && 'expanded')}
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'scaleX(1)' : 'scaleX(0.45)',
          }}
        >
          {ctaLabel}
        </button>
      </header>

      {/* Idle Column Titles */}
      <div className="editorial-titles" aria-hidden={isExpanded}>
        {safeSections.map((section, idx) => (
          <div
            key={section.id}
            className="editorial-title"
            style={{
              left: `${(idx * 100) / colCount + 2.78}%`,
              opacity: mounted && !isExpanded ? 1 : 0,
              transform:
                mounted && !isExpanded ? 'translateY(0)' : 'translateY(14px)',
            }}
          >
            <div>{section.labelTop}</div>
            <div>{section.labelBottom}</div>
          </div>
        ))}
      </div>

      {/* Expanded Active Title */}
      <div
        aria-live="polite"
        className="editorial-active-title"
        style={{
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(16px)',
        }}
      >
        {activeSection && (
          <>
            <div>{activeSection.labelTop}</div>
            <div>{activeSection.labelBottom}</div>
          </>
        )}
      </div>

      {/* Expanded Description */}
      <p
        className="editorial-description"
        style={{
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(14px)',
        }}
      >
        {activeSection ? activeSection.description : ''}
      </p>

      {/* Circular Preview Bubble */}
      <button
        type="button"
        onClick={handleNextStory}
        tabIndex={isExpanded ? 0 : -1}
        aria-label={
          activeSection
            ? `Next: ${safeSections[(activeIndex + 1) % colCount].labelTop} ${
                safeSections[(activeIndex + 1) % colCount].labelBottom
              }`
            : 'Next'
        }
        className="editorial-bubble"
        style={{
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'scale(1)' : 'scale(0.76)',
        }}
      >
        <div className="editorial-bubble-img">
          {activeSection && (
            <img
              src={activeSection.thumbnailImage}
              alt={`${activeSection.labelTop} ${activeSection.labelBottom}`}
              className="editorial-bubble-photo"
            />
          )}
        </div>
        <span className="editorial-bubble-arrow">
          <DiagonalArrowIcon className="editorial-bubble-icon" />
        </span>
      </button>

      {/* Scroll Hint */}
      <button
        type="button"
        onClick={handleNextStory}
        tabIndex={isExpanded ? 0 : -1}
        className="editorial-hint"
        style={{
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(10px)',
        }}
      >
        <span>{scrollHintLabel}</span>
        <DiagonalArrowIcon className="editorial-hint-arrow" />
      </button>

      {/* Custom Cursor */}
      {showCustomCursor && (
        <div
          aria-hidden="true"
          className={cn('editorial-cursor', isExpanded && 'expanded')}
          style={{
            opacity: cursorPos.visible ? 1 : 0,
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`,
          }}
        >
          <div
            className="editorial-cursor-inner"
            style={{
              transform: cursorPressed
                ? 'scale(0.84) rotate(60deg)'
                : hoveredId || isExpanded
                ? 'scale(1.04) rotate(30deg)'
                : 'scale(1) rotate(0deg)',
            }}
          >
            <AsteriskCursorSvg className="editorial-cursor-svg" />
          </div>
        </div>
      )}
    </section>
  );
});

export default EditorialColumnShowcase;
