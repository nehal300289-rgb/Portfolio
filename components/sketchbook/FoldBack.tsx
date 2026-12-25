"use client";

import type { MouseEvent } from "react";
import { useMounted } from "@/components/sketchbook/store";

/**
 * Closes the "Behind the scenes" page from its end. The folded strip lands
 * where the button was, so the reader keeps their place on the page.
 */
export default function FoldBack({ project }: { project: string }) {
  const mounted = useMounted();
  if (!mounted) return null;
  const fold = (e: MouseEvent<HTMLButtonElement>) => {
    const details = e.currentTarget.closest("details");
    const summary = details?.querySelector("summary");
    if (!details || !summary) return;
    const was = e.currentTarget.getBoundingClientRect().top;
    details.dataset.instant = "";
    details.open = false;
    window.scrollBy({
      top: summary.getBoundingClientRect().top - was,
      behavior: "instant",
    });
    summary.focus({ preventScroll: true });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => delete details.dataset.instant),
    );
  };
  return (
    <button type="button" className="sb-mini sb-foldback" onClick={fold}>
      <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path d="M2.5 8 L6 4.5 L9.5 8" />
      </svg>
      Fold it back up
      <span className="sb-visually-hidden">{` (${project})`}</span>
    </button>
  );
}
