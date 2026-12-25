"use client";

import { useState, useRef, useEffect } from "react";
import { links } from "@/data/sketchbook";
import { StampDoodle } from "@/components/sketchbook/illustrations";
import { useMounted } from "@/components/sketchbook/tour";

export default function PostcardFlip() {
  const mounted = useMounted();
  const [open, setOpen] = useState(false);
  const frontRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const movedRef = useRef(false);
  useEffect(() => {
    if (!movedRef.current) return;
    movedRef.current = false;
    (open ? backRef.current : frontRef.current)?.focus({
      preventScroll: true,
    });
  }, [open]);
  if (!mounted) return null;
  const turn = (next: boolean) => {
    movedRef.current = true;
    setOpen(next);
  };
  return (
    <div className="sb-card" data-open={open || undefined}>
      <div className="sb-card-inner">
        <button
          type="button"
          className="sb-card-face sb-card-front"
          aria-expanded={open}
          aria-controls="sb-card-back"
          onClick={() => turn(true)}
          inert={open}
          ref={frontRef}
        >
          <PostcardPicture />
          <span className="sb-card-greeting" aria-hidden="true">
            greetings from the sketchbook
          </span>
          <span className="sb-card-open">
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M3 9 A5 5 0 1 0 5 4.2 M5 1.5 V4.6 H8.1" />
            </svg>
            Open my postcard
          </span>
          <span className="sb-card-corner" aria-hidden="true" />
        </button>
        <div
          className="sb-card-face sb-card-back"
          id="sb-card-back"
          role="group"
          aria-labelledby="sb-card-back-title"
          tabIndex={-1}
          inert={!open}
          ref={backRef}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              turn(false);
            }
          }}
        >
          <StampDoodle />
          <p className="sb-hand sb-card-hello" id="sb-card-back-title">
            hello from Nehal —
          </p>
          <p className="sb-card-text">
            Thanks for wandering through my sketchbook. If something here
            sparked an idea or a question, I’d love to hear about it.
          </p>
          <a
            className="sb-btn sb-btn-primary"
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            Say hello on LinkedIn
            <span className="sb-visually-hidden">
              {" (opens in a new tab)"}
            </span>
          </a>
          <p className="sb-card-email">
            Prefer email?{" "}
            <a className="sb-link" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          </p>
          <button
            type="button"
            className="sb-mini sb-card-close"
            onClick={() => turn(false)}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M13 9 A5 5 0 1 1 11 4.2 M11 1.5 V4.6 H7.9" />
            </svg>
            Turn the postcard over
          </button>
        </div>
      </div>
    </div>
  );
}
/** TEMPORARY — painted picture side of the postcard. viewBox 400×260. */ function PostcardPicture() {
  const ink = "var(--sb-ink-soft)";
  const wobble = {
    filter: "url(#sb-wobble)",
  };
  return (
    <svg
      className="sb-card-art"
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="400" height="260" fill="#f6ecd9" />
      <circle cx="318" cy="70" r="40" fill="var(--sb-pink)" opacity="0.9" />
      <circle cx="70" cy="58" r="30" fill="var(--sb-lilac)" opacity="0.75" />
      <path
        d="M-10 170 C60 120 130 130 200 160 S330 190 410 140 V270 H-10Z"
        fill="var(--sb-teal)"
        opacity="0.45"
      />
      <path
        d="M-10 210 C80 175 170 185 250 205 S360 215 410 195 V270 H-10Z"
        fill="var(--sb-sand)"
      />
      <path
        d="M-10 170 C60 120 130 130 200 160 S330 190 410 140"
        fill="none"
        stroke={ink}
        strokeWidth="1.6"
        style={wobble}
      />
      <path
        d="M150 232 C175 214 205 222 228 206 S268 192 290 182"
        fill="none"
        stroke={ink}
        strokeWidth="2"
        strokeDasharray="1 7"
        strokeLinecap="round"
      />
      <path
        d="M100 96 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z"
        fill="var(--sb-maroon)"
        opacity="0.6"
      />
      <path
        d="M262 112 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z"
        fill="var(--sb-teal)"
        opacity="0.8"
      />
    </svg>
  );
}
