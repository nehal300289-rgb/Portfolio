"use client";

import { Fragment, useRef, useState, type KeyboardEvent } from "react";
import { processSteps } from "@/data/sketchbook";

/** The five steps on one notebook page. Pick a step to read about it. */
export default function IdeaSketch() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onTabKey = (e: KeyboardEvent, i: number) => {
    const last = processSteps.length - 1;
    const next = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowDown: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  return (
    <div className="sb-idea-page">
      <span className="sb-tape sb-tape-lilac" aria-hidden="true" />
      <h3 className="sb-idea-title">how I approach a problem</h3>
      <p className="sb-idea-instr">Pick a step to read about it.</p>
      <div
        className="sb-idea-flow"
        role="tablist"
        aria-label="Steps of my approach"
      >
        {processSteps.map((step, i) => (
          <Fragment key={step.title}>
            <button
              type="button"
              role="tab"
              className="sb-idea-step"
              id={`sb-idea-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`sb-idea-note-${i}`}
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
              <span className="sb-idea-label">{step.sketch}</span>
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
      {processSteps.map((step, i) => (
        <div
          key={step.title}
          className="sb-idea-note"
          id={`sb-idea-note-${i}`}
          role="tabpanel"
          aria-labelledby={`sb-idea-tab-${i}`}
          hidden={i !== active}
        >
          <p className="sb-idea-note-title">
            {`Step ${i + 1} · ${step.title}`}
          </p>
          <p>{step.body}</p>
        </div>
      ))}
    </div>
  );
}
