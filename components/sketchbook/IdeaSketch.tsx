"use client";

import { useState, useRef, useEffect, Fragment } from "react";
import { processSteps } from "@/data/sketchbook";
import { useMounted } from "@/components/sketchbook/tour";

export default function IdeaSketch() {
  const mounted = useMounted();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const openerRef = useRef<HTMLButtonElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusRef = useRef<"page" | "opener" | null>(null);
  useEffect(() => {
    const target = focusRef.current;
    if (!target) return;
    focusRef.current = null;
    (target === "page" ? pageRef.current : openerRef.current)?.focus();
  }, [open]);
  if (!mounted) return null;
  const toggle = () => {
    focusRef.current = open ? "opener" : "page";
    setOpen(!open);
  };
  const close = () => {
    focusRef.current = "opener";
    setOpen(false);
  };
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const n = processSteps.length;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  const step = processSteps[active];
  return (
    <div className="sb-idea">
      <button
        type="button"
        className="sb-idea-opener"
        aria-expanded={open}
        aria-controls="sb-idea-page"
        onClick={toggle}
        ref={openerRef}
      >
        <NotebookDoodle />
        <span className="sb-idea-opener-text">
          <span className="sb-idea-opener-label">
            {open ? "Close the idea sketch" : "Open an idea sketch"}
          </span>
          <span className="sb-idea-opener-hint" aria-hidden="true">
            {open ? "fold it away" : "my approach on one page"}
          </span>
        </span>
        <span className="sb-behind-chevron" aria-hidden="true" />
      </button>
      {open && (
        <div
          className="sb-idea-page"
          id="sb-idea-page"
          role="region"
          aria-labelledby="sb-idea-title"
          tabIndex={-1}
          ref={pageRef}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              close();
            }
          }}
        >
          <span className="sb-tape sb-tape-lilac" aria-hidden="true" />
          <div className="sb-idea-head">
            <h3 className="sb-idea-title" id="sb-idea-title">
              an idea sketch: how I approach a problem
            </h3>
            <button type="button" className="sb-idea-close" onClick={close}>
              Close
              <span className="sb-visually-hidden">{" the idea sketch"}</span>
              <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                <path d="M2 2 L10 10 M10 2 L2 10" />
              </svg>
            </button>
          </div>
          <p className="sb-idea-instr">Pick a step to read about it.</p>
          <div
            className="sb-idea-flow"
            role="tablist"
            aria-label="Steps of my approach"
          >
            {processSteps.map((s, i) => (
              <Fragment key={s.title}>
                <button
                  type="button"
                  role="tab"
                  className="sb-idea-step"
                  id={`sb-idea-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="sb-idea-note"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                >
                  <span className="sb-idea-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="sb-idea-label">{s.sketch}</span>
                </button>
                {i < processSteps.length - 1 && (
                  <svg
                    className="sb-idea-arrow"
                    viewBox="0 0 32 16"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M2 9 C10 5 18 11 27 7 M22 3.5 L27.5 7 L22.5 11.5" />
                  </svg>
                )}
              </Fragment>
            ))}
          </div>
          <div
            key={active}
            className="sb-idea-note"
            id="sb-idea-note"
            role="tabpanel"
            aria-labelledby={`sb-idea-tab-${active}`}
          >
            <p className="sb-idea-note-title">
              {"Step "}
              {active + 1}
              {" · "}
              {step.title}
            </p>
            <p>{step.body}</p>
          </div>
        </div>
      )}
    </div>
  );
}
/** TEMPORARY — small spiral notebook with a folded corner. viewBox 64×64. */ function NotebookDoodle() {
  return (
    <svg
      className="sb-idea-doodle"
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <g
        style={{
          filter: "url(#sb-wobble)",
        }}
      >
        <path
          d="M14 8 H50 V44 L40 56 H14 Z"
          fill="#fffaf0"
          stroke="var(--sb-ink-soft)"
          strokeWidth="1.6"
        />
        <path
          d="M50 44 L40 44 L40 56"
          fill="var(--sb-sand)"
          stroke="var(--sb-ink-soft)"
          strokeWidth="1.4"
        />
        <path
          d="M21 22 H43 M21 29 H43 M21 36 H35"
          stroke="var(--sb-teal)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M24 46 C28 40 32 48 36 41"
          fill="none"
          stroke="var(--sb-maroon)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {[14, 22, 30, 38, 46].map((y) => (
          <circle
            key={y}
            cx="14"
            cy={y}
            r="2.6"
            fill="none"
            stroke="var(--sb-ink-soft)"
            strokeWidth="1.3"
          />
        ))}
      </g>
      <circle cx="47" cy="14" r="5" fill="var(--sb-pink)" opacity="0.85" />
    </svg>
  );
}
