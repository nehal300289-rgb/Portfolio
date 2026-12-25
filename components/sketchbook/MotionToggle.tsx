"use client";

import { useEffect } from "react";
import { pausedStore, useMounted, usePaused } from "@/components/sketchbook/store";

/** Lets a visitor stop the moving scenery and avatar. */
export default function MotionToggle() {
  const mounted = useMounted();
  const paused = usePaused();
  useEffect(() => {
    document
      .querySelector(".sb-root")
      ?.toggleAttribute("data-paused", paused);
  }, [paused]);
  if (!mounted) return null;
  return (
    <button
      type="button"
      className="sb-motion-toggle"
      onClick={() => pausedStore.set(!paused)}
    >
      <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path d={paused ? "M3.5 2 L10 6 L3.5 10Z" : "M4 2.5 V9.5 M8 2.5 V9.5"} />
      </svg>
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
