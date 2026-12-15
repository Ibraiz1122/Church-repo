import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { CrossMark } from "@/components/church-site";
import { churchImages } from "@/data/church-images";
import { homeContent, ministries } from "@/data/site";

/** A single candle drawn in brass hairlines; the flame flickers softly (see styles.css). */
function CandleIcon() {
  return (
    <svg aria-hidden="true" className="explorer-candle" fill="none" viewBox="0 0 40 56">
      <path
        className="explorer-candle__flame"
        d="M20 3c3.6 4.3 5.4 7.7 5.4 10.3a5.4 5.4 0 0 1-10.8 0C14.6 10.7 16.4 7.3 20 3Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path d="M20 18.5v3.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.25" />
      <path d="M13 22h14v24H13z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M5 46h30" stroke="currentColor" strokeLinecap="round" strokeWidth="1.25" />
    </svg>
  );
}

/**
 * The ministries section of the home page: one ministry shown large inside an arch, with the full
 * list beside it. It moves to the next ministry on its own (a thin brass line shows the time
 * left) until the visitor picks one; it pauses while hovered or off screen, and never moves
 * by itself for people who ask their device for reduced motion.
 */
export function MinistryExplorer() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const rootRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const ministry = ministries[active] ?? ministries[0]!;
  const paused = hovered || !onScreen;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoplay(false);

    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(!!entry?.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  function choose(index: number, focus = false) {
    setAutoplay(false);
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  }

  function advance() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive((index) => (index + 1) % ministries.length);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = ministries.length - 1;
    const keys: Record<string, number> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next, true);
  }

  return (
    <section aria-labelledby="ministries-title" className="ministry-explorer" ref={rootRef}>
      <div className="page-wrap ministry-explorer__grid">
        <div className="section-heading section-heading--centered ministry-explorer__intro">
          <p className="eyebrow">Ministries</p>
          <h2 id="ministries-title">{homeContent.ministriesTitle}</h2>
          <p>{homeContent.ministriesIntro}</p>
        </div>

        <div
          className="ministry-explorer__frame"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="ministry-explorer__window">
            <div className="ministry-explorer__photos">
              {ministries.map((item, index) => (
                <img
                  alt={index === active ? item.imageLabel.replace("Photo: ", "") : ""}
                  aria-hidden={index === active ? undefined : true}
                  className={`explorer-photo${index === active ? " is-active" : ""}`}
                  key={item.id}
                  loading={index === 0 ? "eager" : "lazy"}
                  src={churchImages.ministries[item.id]}
                />
              ))}
            </div>

            <div
              aria-labelledby={`ministry-tab-${ministry.id}`}
              className="ministry-explorer__panel"
              id="ministry-panel"
              role="tabpanel"
            >
              <div className="ministry-explorer__panel-body" key={ministry.id}>
                <CandleIcon />
                <h3>{ministry.title}</h3>
                <p>{ministry.description}</p>
                <Link
                  aria-label={`Read more about ${ministry.title}`}
                  className="text-link"
                  hash={ministry.id}
                  to="/ministries"
                >
                  Read more
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-label="Ministries"
          aria-orientation="vertical"
          className="ministry-explorer__tabs"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          role="tablist"
        >
          {ministries.map((item, index) => {
            const selected = index === active;
            return (
              <button
                aria-controls="ministry-panel"
                aria-selected={selected}
                className={`explorer-tab${selected ? " is-active" : ""}`}
                id={`ministry-tab-${item.id}`}
                key={item.id}
                onClick={() => choose(index)}
                onKeyDown={onTabKeyDown}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                role="tab"
                tabIndex={selected ? 0 : -1}
                type="button"
              >
                <span className="explorer-tab__head">
                  <span className="explorer-tab__title">{item.title}</span>
                  <CrossMark />
                </span>
                <span className="explorer-tab__summary">
                  <span>{item.summary}</span>
                </span>
                {selected && autoplay && (
                  <span
                    aria-hidden="true"
                    className="explorer-tab__progress"
                    key={`${item.id}-progress`}
                    onAnimationEnd={advance}
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
