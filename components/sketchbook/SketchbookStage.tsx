/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck -- recovered 24 Dec 2026 without its type annotations; add them back over time.
"use client";

import {
  useRef,
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
} from "react";
import {
  SECTION_POSE,
  resolvePoseId,
  POSES,
  AVAILABLE_POSES,
} from "@/components/sketchbook/poses";
import LivingAvatar from "@/components/sketchbook/LivingAvatar";
import { sectionStore } from "@/components/sketchbook/store";

/**
 * The stage wraps the page content and owns two layers:
 *
 *  1. the hand-drawn trail, an SVG path threaded through every visible
 *     [data-waypoint] element in DOM order, and
 *  2. the avatar guide, one figure that accompanies the visitor.
 *
 * Scrolling stays native — this only *reads* the scroll position.
 *
 * ONE RULE FOR EVERY SECTION (welcome, experience, projects, process, about, contact)
 *
 *  - Active section: the last section whose top has passed the activation
 *    line (in perch mode: her spot in it, see pickSection). A change only counts once the
 *    boundary is HYSTERESIS px past the line and has stayed there for DWELL
 *    ms, so hovering near a boundary never makes her flicker. At the very
 *    bottom of the page the last section that is on screen wins.
 *  - Arrival: the previous pose retires (a short fade) and the guide reappears
 *    in the new section in that section's pose with one subtle entrance.
 *    Under reduced motion the swap is instant, with no animation.
 *  - While a link is scrolling the page, she stays retired and arrives once,
 *    at the destination, so the sections passed on the way don't each flash
 *    an entrance. The hold ends when the scroll ends (scrollend, or no scroll
 *    events for QUIET_MS); if the visitor takes over mid-scroll, it simply
 *    ends when they stop.
 *
 * Where she stands — three modes:
 *  - "travel" (wide screens): on the trail, with her feet at
 *    a focus line in the viewport, but only along the active section's own
 *    stretch of trail, so she walks with the reader inside a section and
 *    arrives at the next one. The trail runs through reserved space only.
 *    Under reduced motion she does not glide: she stays pinned at the focus
 *    line (like position: sticky) and section changes are an instant swap.
 *  - "perch" (fallback, wide screens whose trail is broken up): on the
 *    section's perch in the trail column.
 *  - "pocket" (narrow screens, < 1024 px or short): a compact guide in the
 *    bottom-right corner of the screen, so the content gets the full width
 *    (no slot beside headings). Tap her for a short note; the note can be
 *    closed and she can be tucked away entirely. On the
 *    welcome page she is the figure in the scene, so only one Nehal shows.
 *
 * Waypoint attributes:
 *   data-waypoint         a point on the trail
 *   data-perch            a spot she may stand on in perch mode
 *   data-section="id"     from here on the trail belongs to that section
 *   --sb-bubble-side      CSS custom property: top | top-end
 */ /** One short, optional comment per section. Shown when she is clicked. */ const COMMENTS =
  {
    welcome:
      "Hi, I'm Nehal — the pocket-sized edition. Scroll on and I'll walk with you.",
    experience:
      "This is what I do now. The projects further down show how I got here.",
    projects:
      "These come from my studies. Open “Behind the scenes” on a card for the details.",
    process:
      "This is how I like to begin: with the workflow, not the tool. Pick a step to read about it.",
    about: "The longer story — work, study, and the sketching in between.",
    contact: "Postcards welcome. I'd love to hear from you.",
  };
/** Sections in page order. */
const SECTIONS = Object.keys(SECTION_POSE);
const FOCUS = 0.62; // travel mode: where in the viewport her feet aim
const ACTIVE_LINE = 0.5; // travel / pocket: a section is active once its top passes this line
const PERCH_LINE = 0.78; // perch mode: …once her spot in it passes this line
const HYSTERESIS = 48; // px a boundary must be past the line before it counts
const DWELL = 140; // ms a new section must stay active before she moves
/** she sits back down once she has stood still this long */
const SIT_MS = 320;
const RETIRE_MS = 200; // keep in step with the .sb-guide-body fade-out
const QUIET_MS = 220; // a page-driven scroll has ended once it has been quiet this long
const START_MS = 160; // …or if it never started
const HOLD_MAX_MS = 4000; // safety net
const DISMISSED_KEY = "sb-welcome-dismissed";
const TUCKED_KEY = "sb-guide-tucked";
// Small deterministic wiggle so the line looks drawn by hand.
const wiggle = (y) => 5 * Math.sin(y / 41) + 3 * Math.sin(y / 17 + 1.3);
/** x of the trail at height y, between two consecutive waypoints. */
function trailX(a, b, y) {
  const t = Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y)));
  const eased = t * t * (3 - 2 * t);
  // The wiggle fades to zero at each waypoint so perches stay exact.
  return a.x + (b.x - a.x) * eased + wiggle(y) * Math.sin(Math.PI * t);
}
function buildPath(points) {
  let d = "";
  for (let i = 0; i < points.length; i++) {
    const b = points[i];
    const a = points[i - 1];
    if (!a || b.gap || b.y - a.y < 4) {
      d += `M${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      continue;
    }
    for (let y = a.y + 6; y < b.y; y += 6)
      d += `L${trailX(a, b, y).toFixed(1)} ${y.toFixed(1)}`;
    d += `L${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  return d;
}
/** Size and offset so the pose's anchor lands exactly on the trail point. */
function poseStyle(pose) {
  const ratio = pose.src.width / pose.src.height;
  const h = `calc(var(--sb-avatar-h) * ${pose.height})`;
  return {
    height: h,
    width: `calc(${h} * ${ratio})`,
    // Offsets are measured from the trail point, which sits at the bottom
    // centre of the button (see --sb-guide-pad in the stylesheet).
    left: `calc(var(--sb-avatar-w) / 2 + var(--sb-guide-pad) + ${h} * ${-ratio * pose.anchorX})`,
    bottom: `calc(var(--sb-guide-pad) + ${h} * ${pose.anchorY - 1})`,
  };
}
const readFlag = (key) => {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};
const writeFlag = (key, on) => {
  try {
    if (on) sessionStorage.setItem(key, "1");
    else sessionStorage.removeItem(key);
  } catch {}
};
export default function SketchbookStage({ children }) {
  const stageRef = useRef(null);
  const guideRef = useRef(null);
  const bodyRef = useRef(null);
  const pathRef = useRef(null);
  const welcomeDoneRef = useRef(false);
  /** set when the guide has retired and should make its entrance on the next render */
  const enterRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("travel");
  /** where she is drawn (updates when she lands) */
  const [place, setPlace] = useState({
    section: "welcome",
    side: "top",
  });
  /** walking along the trail (she gets up from the seated pose for it) */
  const [moving, setMoving] = useState(false);
  /** read by the avatar every frame: is she walking, and how far */
  const motionRef = useRef({ walking: false, distance: 0, hop: 0 });
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    const stage = stageRef.current;
    const guide = guideRef.current;
    const body = bodyRef.current;
    const path = pathRef.current;
    if (!stage || !guide || !body || !path) return;
    const wide = window.matchMedia(
      "(min-width: 1024px) and (min-height: 560px)",
    );
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = motionRef.current;
    let points = [];
    let perches = [];
    let stageTop = 0;
    let mode = "travel";
    let frame = 0;
    let curY = null; // travel mode: current height on the trail
    let sitTimer = 0;
    let active = null; // the section whose pose is shown
    let pending = null; // a new section waiting out DWELL
    let arriving = null; // the section she is on her way to
    let dwellTimer = 0;
    let retireTimer = 0;
    let retired = false; // faded out, between two sections
    let holding = false; // a link is scrolling the page
    let current = "";
    const moveTo = (x, y) => {
      guide.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    /** Tell React where she is. Returns false when nothing changed. */
    const announce = (section, side) => {
      const key = `${section}|${side}`;
      if (key === current) return false;
      current = key;
      setPlace({
        section,
        side,
      });
      return true;
    };
    const retire = () => {
      retired = true;
      body.dataset.phase = "out";
    };
    /** Show her again. The entrance runs after React has swapped the pose. */
    const enter = (changed) => {
      retired = false;
      if (changed) enterRef.current = true;
      else body.dataset.phase = "in";
    };
    /** Her steps follow the distance she covers. */
    const stride = (moving, delta) => {
      motion.walking = moving;
      motion.distance += Math.abs(delta);
      window.clearTimeout(sitTimer);
      if (moving) setMoving(true);
      else sitTimer = window.setTimeout(() => setMoving(false), SIT_MS);
    };
    /**
     * The section that should be active now, with hysteresis. Each section
     * has a marker that must pass an activation line:
     *  - travel / pocket: the section's top, at ACTIVE_LINE;
     *  - perch: her own spot in that section, at PERCH_LINE, so she always
     *    arrives where she can be seen.
     */
    const pickSection = () => {
      const perchMode = mode === "perch";
      const line =
        window.innerHeight * (perchMode ? PERCH_LINE : ACTIVE_LINE);
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const tops = SECTIONS.map((id) => ({
        id,
        el: document.getElementById(id),
      }))
        .filter((s) => s.el !== null)
        .map(({ id, el }) => {
          const perch = perchMode
            ? perches.find((p) => p.section === id)
            : undefined;
          return {
            id,
            top: perch
              ? perch.y + stageTop - window.scrollY
              : el.getBoundingClientRect().top,
          };
        });
      if (!tops.length) return "welcome";
      let pick = tops[0].id;
      for (const s of tops)
        if (s.top <= line || (atBottom && s.top < window.innerHeight * 0.85))
          pick = s.id;
      if (active && pick !== active && !atBottom) {
        // Stay put while the boundary between the two is still near the line.
        const later =
          SECTIONS.indexOf(pick) > SECTIONS.indexOf(active) ? pick : active;
        const boundary = tops.find((s) => s.id === later);
        if (boundary && Math.abs(boundary.top - line) < HYSTERESIS)
          return active;
      }
      return pick;
    };
    /** The active section's stretch of trail: its first waypoint up to the next section's. */
    const segment = (id) => {
      const start = points.findIndex((p) => p.section === id);
      if (start === -1)
        return {
          first: points[0],
          last: points[points.length - 1],
        };
      let end = start;
      while (
        end + 1 < points.length &&
        !(points[end + 1].section && points[end + 1].section !== id)
      )
        end++;
      return {
        first: points[start],
        last: points[end],
      };
    };
    const placeTravel = (id) => {
      const { first, last } = segment(id);
      const target = Math.min(
        last.y,
        Math.max(first.y, window.scrollY + window.innerHeight * FOCUS - stageTop),
      );
      const before = curY;
      // Ease towards the target so she glides instead of snapping; after an
      // arrival (curY reset to null) she starts exactly in place. Under
      // reduced motion she is simply pinned at the line, like position: sticky.
      curY =
        curY === null || still.matches ? target : curY + (target - curY) * 0.1;
      const moving = Math.abs(target - curY) >= 0.5;
      if (moving) frame = requestAnimationFrame(update);
      else curY = target;
      stride(moving, before === null ? 0 : curY - before);
      let i = 1;
      while (i < points.length - 1 && points[i].y < curY) i++;
      moveTo(trailX(points[i - 1], points[i], curY), curY);
      return "top";
    };
    const placePerch = (id) => {
      const p = perches.find((q) => q.section === id) ?? perches[0];
      // (pickSection uses the same perch as the section's marker)
      if (!p) return "top";
      moveTo(p.x, p.y);
      return p.side;
    };
    /** Put her in the active section; returns the note side for that spot. */
    const place = () => {
      if (active === null) return "top";
      if (mode === "pocket") return "pocket"; // fixed in the corner by CSS
      return mode === "travel" ? placeTravel(active) : placePerch(active);
    };
    /** Move to another section: retire, re-place, arrive. */
    const arrive = (next, alreadyOut = false) => {
      window.clearTimeout(retireTimer);
      arriving = next;
      sectionStore.set(next);
      const land = () => {
        arriving = null;
        active = next;
        curY = null;
        stride(false, 0);
        const side = place();
        enter(announce(next, side));
      };
      if (still.matches) {
        land();
        return;
      }
      if (!alreadyOut) retire();
      retireTimer = window.setTimeout(land, alreadyOut ? 0 : RETIRE_MS);
    };
    /** Check the active section; a change has to hold for DWELL first. */
    const evaluate = () => {
      if (holding) return;
      const pick = pickSection();
      if (pick === active && arriving === null) {
        pending = null;
        window.clearTimeout(dwellTimer);
        return;
      }
      if (pick === arriving) {
        // already on her way there: let the arrival finish
        pending = null;
        window.clearTimeout(dwellTimer);
        return;
      }
      if (pick === pending) return;
      pending = pick;
      window.clearTimeout(dwellTimer);
      dwellTimer = window.setTimeout(() => {
        pending = null;
        if (holding) return;
        const now = pickSection();
        if (now !== (arriving ?? active)) arrive(now, retired);
      }, DWELL);
    };
    const measure = () => {
      const rect = stage.getBoundingClientRect();
      stageTop = rect.top + window.scrollY;
      const next = [];
      let hiddenSinceLast = false;
      const read = (el, gap) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left - rect.left,
          y: r.top - rect.top,
          section: el.dataset.section,
          perch: el.dataset.perch !== undefined,
          gap,
          side:
            getComputedStyle(el).getPropertyValue("--sb-bubble-side").trim() ||
            "top",
        };
      };
      stage.querySelectorAll("[data-waypoint]").forEach((el) => {
        if (el.offsetParent === null) {
          hiddenSinceLast = true;
          return;
        }
        next.push(read(el, hiddenSinceLast && next.length > 0));
        hiddenSinceLast = false;
      });
      points = next;
      perches = points.filter((p) => p.perch);
      const continuous =
        points.length > 1 &&
        points.every(
          (p, i) => i === 0 || (!p.gap && p.y - points[i - 1].y >= 4),
        );
      const nextMode = !wide.matches
        ? "pocket"
        : continuous
          ? "travel"
          : "perch";
      if (nextMode !== mode) {
        mode = nextMode;
        current = ""; // the note side changes with the mode
        setMode(mode);
      }
      stage.dataset.guideMode = mode;
      if (mode === "pocket") guide.style.transform = "";
      path.setAttribute("d", mode === "pocket" ? "" : buildPath(points));
      curY = null;
      stride(false, 0);
      update();
    };
    function update() {
      frame = 0;
      if (!points.length && !perches.length && mode !== "pocket") return;
      if (active === null) {
        // First placement: no entrance, she simply takes over from the static figure.
        active = pickSection();
        sectionStore.set(active);
        announce(active, place());
        body.dataset.phase = "in";
      } else {
        evaluate();
        if (!retired) {
          const side = place();
          // a perch's note side can change with the layout (e.g. on resize)
          if (mode !== "travel") announce(active, side);
        }
      }
      if (!stage.dataset.guide) {
        stage.dataset.guide = "on";
        guide.style.opacity = "1";
        setReady(true);
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    /* A scroll the page itself makes (a link): she retires for
    the journey and arrives once, at the destination. The visitor stays in
    control: any scrolling of theirs simply extends the journey until the
    page has been quiet for QUIET_MS. */
    let quietTimer = 0;
    let maxTimer = 0;
    const onHoldScroll = () => {
      window.clearTimeout(quietTimer);
      quietTimer = window.setTimeout(settle, QUIET_MS);
    };
    function settle() {
      window.removeEventListener("scrollend", settle);
      window.removeEventListener("scroll", onHoldScroll);
      window.clearTimeout(quietTimer);
      window.clearTimeout(maxTimer);
      release();
    }
    function release() {
      if (!holding) return;
      holding = false;
      const pick = pickSection();
      if (pick !== active) arrive(pick, retired);
      else if (retired) {
        curY = null;
        place();
        enter(false);
      } else place();
    }
    const hold = () => {
      holding = true;
      pending = null;
      window.clearTimeout(dwellTimer);
      window.clearTimeout(retireTimer);
      arriving = null;
      if (!still.matches) retire();
      window.removeEventListener("scrollend", settle);
      window.addEventListener("scrollend", settle);
      window.removeEventListener("scroll", onHoldScroll);
      window.addEventListener("scroll", onHoldScroll, {
        passive: true,
      });
      window.clearTimeout(quietTimer);
      quietTimer = window.setTimeout(settle, START_MS); // nothing scrolls: already there
      window.clearTimeout(maxTimer);
      maxTimer = window.setTimeout(settle, HOLD_MAX_MS);
    };
    // In-page links (nav, shortcuts, "View my work"…): hold her for the
    // scroll.
    const onClick = (e) => {
      const a = e.target?.closest?.("a[href^='#']");
      if (
        !a ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const id = decodeURIComponent(a.getAttribute("href").slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      hold();
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);
    document.fonts?.ready.then(measure);
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    window.addEventListener("resize", measure);
    document.addEventListener("click", onClick);
    wide.addEventListener("change", measure);
    still.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(sitTimer);
      window.clearTimeout(dwellTimer);
      window.clearTimeout(retireTimer);
      window.clearTimeout(quietTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("scroll", onHoldScroll);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", settle);
      window.removeEventListener("resize", measure);
      document.removeEventListener("click", onClick);
      wide.removeEventListener("change", measure);
      still.removeEventListener("change", measure);
    };
  }, []);
  // Her entrance, once React has drawn the new section's pose (still hidden).
  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (!enterRef.current || !body) return;
    enterRef.current = false;
    void body.offsetWidth; // start the transition from the hidden state
    body.dataset.phase = "in";
  }, [place]);
  // Restore "tucked away" (pocket mode) for this visit. Runs once after
  // hydration, so the server render and the first client render agree.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading sessionStorage after hydration
    if (readFlag(TUCKED_KEY)) setTucked(true);
  }, []);
  // The welcome note greets visitors once (wide screens only, where she
  // stands in the scene); every other note waits to be asked.
  useEffect(() => {
    if (!ready) return;
    const greet =
      place.section === "welcome" &&
      mode !== "pocket" &&
      !welcomeDoneRef.current &&
      !readFlag(DISMISSED_KEY);
    setOpen(greet);
    if (place.section !== "welcome") welcomeDoneRef.current = true;
  }, [ready, place.section, mode]);
  const close = useCallback(() => {
    setOpen(false);
    welcomeDoneRef.current = true;
    writeFlag(DISMISSED_KEY, true);
  }, []);
  const tuck = useCallback((on) => {
    setTucked(on);
    setOpen(false);
    writeFlag(TUCKED_KEY, on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);
  const pocket = mode === "pocket";
  const restPose = resolvePoseId(SECTION_POSE[place.section]);
  // Seated in About: she stands up to walk and sits down again.
  const poseId = restPose === "sketch" && moving ? "think" : restPose;
  const showBubble = ready && open;
  return (
      <div
        className="sb-stage"
        ref={stageRef}
        data-section={place.section}
        data-tucked={(pocket && tucked) || undefined}
      >
        <svg className="sb-trail-line" aria-hidden="true" focusable="false">
          <path ref={pathRef} d="" />
        </svg>
        {children}
        <div
          className="sb-guide"
          ref={guideRef}
          style={{
            opacity: 0,
            "--sb-figure": POSES[poseId].figure,
          }}
          data-facing={POSES[poseId].facing}
          data-pose={poseId}
        >
          <div className="sb-guide-body" ref={bodyRef} data-phase="in">
            <span className="sb-guide-shadow" aria-hidden="true" />
            <button
              type="button"
              className="sb-guide-btn"
              aria-expanded={open}
              aria-controls="sb-guide-note"
              aria-label={
                open
                  ? "Hide Nehal's note"
                  : "Show a note from Nehal about this section"
              }
              onClick={() => {
                motionRef.current.hop = 1;
                if (open) close();
                else setOpen(true);
              }}
            >
              <LivingAvatar
                pose={poseId}
                poses={AVAILABLE_POSES}
                styleFor={poseStyle}
                motion={motionRef}
              />
            </button>
            <div id="sb-guide-note">
              {showBubble && (
                <div
                  className="sb-bubble sb-glass"
                  data-side={place.side}
                  role="note"
                >
                  <p>{COMMENTS[place.section]}</p>
                  {pocket && (
                    <button
                      type="button"
                      className="sb-bubble-tuck"
                      onClick={() => tuck(true)}
                    >
                      Tuck me away
                    </button>
                  )}
                  <button
                    type="button"
                    className="sb-bubble-close"
                    onClick={close}
                    aria-label="Dismiss note"
                  >
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M2 2 L10 10 M10 2 L2 10" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        {ready && pocket && tucked && (
          <button
            type="button"
            className="sb-pocket-tab sb-glass"
            onClick={() => tuck(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M4 19 C8 17 7 12 11 11 S17 9 19 5"
                strokeDasharray="2 3.2"
              />
              <circle cx="19.2" cy="4.8" r="2.2" />
            </svg>
            <span className="sb-visually-hidden">Show Nehal, your guide</span>
          </button>
        )}
      </div>
  );
}
