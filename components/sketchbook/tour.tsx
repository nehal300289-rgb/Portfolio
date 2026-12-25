"use client";

import {
  createContext,
  useSyncExternalStore,
  useContext,
  useEffect,
  type RefObject,
} from "react";

export const TOUR_STOPS = [
  {
    id: "projects",
    name: "Projects",
    comment:
      "Four projects from my studies — open “Behind the scenes” on any card for the details.",
  },
  {
    id: "process",
    name: "Process",
    comment:
      "The workflow comes first and the tool second; the idea sketch steps through it.",
  },
  {
    id: "about",
    name: "About",
    comment:
      "Work, study and volunteering — the “On this page” links jump straight to each.",
  },
  {
    id: "contact",
    name: "Contact",
    comment: "Last stop: LinkedIn is the best place to say hello.",
  },
];
/** Shown while the tour is on but the visitor is back above the first stop. */
const INTRO_COMMENT =
  "Four quick stops through my work. Press Start and I’ll take you there.";
export const stopOf = (section: string) =>
  TOUR_STOPS.findIndex((s) => s.id === section);
export const TourContext = createContext({
  ready: false,
  on: false,
  start: () => {},
});
const noop = () => () => {};
export function useMounted() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
export function TourButton() {
  const { ready, on, start } = useContext(TourContext);
  if (!ready || on) return null;
  return (
    <button type="button" className="sb-btn sb-btn-tour" onClick={start}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 19 C8 17 7 12 11 11 S17 9 19 5" strokeDasharray="2 3.2" />
        <circle cx="19.2" cy="4.8" r="2.2" />
      </svg>
      Explore with me
      <span className="sb-btn-tour-note">
        {"· "}
        {TOUR_STOPS.length}
        {" stops"}
      </span>
    </button>
  );
}
/* Bottom clearance: room below the page while the panel is open, so nothing
   (the content on narrow screens, the full-width footer on wide ones) has to
   stay under it. When the tour ends the clearance is
   kept until it has scrolled out of view, so removing it never moves the page. */
let clearanceToken = 0;
function releaseClearance() {
  const token = ++clearanceToken;
  const root = document.documentElement;
  const tryRelease = () => {
    if (token !== clearanceToken)
      return window.removeEventListener("scroll", tryRelease);
    const clear =
      parseFloat(root.style.getPropertyValue("--sb-tour-clear")) || 0;
    const belowView = root.scrollHeight - (window.scrollY + window.innerHeight);
    if (belowView < clear) return;
    root.style.removeProperty("--sb-tour-clear");
    window.removeEventListener("scroll", tryRelease);
  };
  tryRelease();
  if (root.style.getPropertyValue("--sb-tour-clear"))
    window.addEventListener("scroll", tryRelease, {
      passive: true,
    });
}
export function TourPanel({
  stop,
  panelRef,
  onBack,
  onNext,
  onExit,
}: {
  stop: number;
  panelRef: RefObject<HTMLElement | null>;
  onBack: () => void;
  onNext: () => void;
  onExit: () => void;
}) {
  const intro = stop < 0;
  const here = intro ? null : TOUR_STOPS[stop];
  const last = stop === TOUR_STOPS.length - 1;
  const next = TOUR_STOPS[stop + 1];
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    clearanceToken++; // cancel a pending release from an earlier tour
    const root = document.documentElement;
    const set = () => {
      const r = el.getBoundingClientRect();
      root.style.setProperty(
        "--sb-tour-clear",
        `${Math.ceil(window.innerHeight - r.top + 16)}px`,
      );
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    window.addEventListener("resize", set);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", set);
      releaseClearance();
    };
  }, [panelRef]);
  return (
    <section
      className="sb-tour-panel sb-glass"
      aria-label="Quick tour with Nehal"
      tabIndex={-1}
      ref={panelRef}
    >
      <div className="sb-tour-head">
        <p className="sb-tour-step" aria-hidden="true">
          {here ? (
            <>
              <span className="sb-tour-stop">{here.name}</span>
              {" · "}
              {stop + 1}
              {" of "}
              {TOUR_STOPS.length}
            </>
          ) : (
            <span className="sb-tour-stop">Quick tour</span>
          )}
        </p>
        <button type="button" className="sb-tour-exit" onClick={onExit}>
          <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
            <path d="M2.5 2.5 L9.5 9.5 M9.5 2.5 L2.5 9.5" />
          </svg>
          Exit
          <span className="sb-visually-hidden">{" tour"}</span>
        </button>
      </div>
      <p className="sb-tour-text" aria-live="polite">
        <span className="sb-visually-hidden">
          {here
            ? `${here.name}, stop ${stop + 1} of ${TOUR_STOPS.length}: `
            : "Quick tour: "}
        </span>
        {here ? here.comment : INTRO_COMMENT}
      </p>
      <div className="sb-tour-foot">
        <ol className="sb-tour-dots" aria-hidden="true">
          {TOUR_STOPS.map((s, i) => (
            <li
              key={s.id}
              data-on={i <= stop || undefined}
              data-here={i === stop || undefined}
            />
          ))}
        </ol>
        <div className="sb-tour-actions">
          <button
            key="back"
            type="button"
            className="sb-mini"
            onClick={onBack}
            disabled={stop <= 0}
          >
            <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <path d="M10 6 H2 M5.5 2.5 L2 6 L5.5 9.5" />
            </svg>
            Back
            {stop > 0 && (
              <span className="sb-visually-hidden">
                {": "}
                {TOUR_STOPS[stop - 1].name}
              </span>
            )}
          </button>
          <button
            key="next"
            type="button"
            className="sb-mini sb-mini-primary"
            onClick={last ? onExit : onNext}
          >
            {last ? (
              "Finish"
            ) : (
              <>
                {intro ? "Start" : "Next"}
                <span className="sb-visually-hidden">
                  {": "}
                  {next.name}
                </span>
                <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                  <path d="M2 6 H10 M6.5 2.5 L10 6 L6.5 9.5" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
