import type { StaticImageData } from "next/image";
import avatarWave from "@/public/sketchbook/avatar-wave.png";
import avatarPointRight from "@/public/sketchbook/avatar-point-right.png";
import avatarThink from "@/public/sketchbook/avatar-think.png";
import avatarSketchSeated from "@/public/sketchbook/avatar-sketch-seated.png";
import avatarPostcard from "@/public/sketchbook/avatar-postcard.png";

export type PoseId =
  "wave" | "point" | "think" | "sketch" | "postcard";
export type SectionId =
  "welcome" | "experience" | "projects" | "process" | "about" | "contact";

export type Pose = {
  src: StaticImageData;
  height: number;
  anchorX: number;
  anchorY: number;
  facing: "front" | "left" | "right";
  reach: { left: number; right: number };
  figure: number;
};

export const CANVAS = {
  width: 1600,
  height: 1800,
  groundY: 1740,
  anchorX: 800,
  standingHeight: 1600,
};
/** Wave measurements in its own file (px). */
const WAVE = {
  height: 900,
  figureHeight: 891,
};
export function canvasPose(
  src: StaticImageData,
  facing: Pose["facing"],
  reachPx: { left: number; right: number },
  figurePx = CANVAS.standingHeight,
): Pose {
  const height =
    (CANVAS.height / CANVAS.standingHeight) * (WAVE.figureHeight / WAVE.height);
  return {
    src,
    height,
    anchorX: CANVAS.anchorX / CANVAS.width,
    anchorY: CANVAS.groundY / CANVAS.height,
    facing,
    reach: {
      left: reachPx.left / CANVAS.height,
      right: reachPx.right / CANVAS.height,
    },
    figure: figurePx / CANVAS.standingHeight,
  };
}
export const POSES: Record<PoseId, Pose> = {
  // The approved illustration. Fallback for everything below.
  wave: {
    src: avatarWave,
    height: 1,
    anchorX: 0.5,
    anchorY: 1,
    facing: "front",
    reach: {
      left: 160 / 900,
      right: 160 / 900,
    },
    figure: 1,
  },
  // Reach values are the measured painted extents left / right of x = 800.
  // Points to the viewer's right, so Projects keeps its trail on the LEFT and
  // the narrow-screen slot sits left of the heading: she points at the content.
  point: canvasPose(avatarPointRight, "right", {
    left: 279,
    right: 502,
  }),
  think: canvasPose(avatarThink, "front", {
    left: 318,
    right: 266,
  }),
  // Seated: anchor = centre of the seat on the ground line.
  sketch: canvasPose(
    avatarSketchSeated,
    "front",
    {
      left: 435,
      right: 418,
    },
    1107,
  ),
  postcard: canvasPose(avatarPostcard, "front", {
    left: 307,
    right: 253,
  }),
};
export const SECTION_POSE: Record<SectionId, PoseId> = {
  welcome: "wave",
  experience: "wave",
  projects: "point",
  process: "think",
  about: "sketch",
  contact: "postcard",
};
export const STRIDE_PX = 96;
export const FALLBACK_POSE: PoseId = "wave";
export function resolvePoseId(id: PoseId) {
  return POSES[id] ? id : FALLBACK_POSE;
}
export const AVAILABLE_POSES = Object.keys(POSES) as PoseId[];
/** Her largest drawn height (on the welcome page), used to pick image sizes. */
export const AVATAR_H = {
  wide: 230,
  narrow: 190,
};
export function poseSizes(pose: Pose) {
  const w = (h: number) =>
    Math.ceil(h * pose.height * (pose.src.width / pose.src.height));
  return `(min-width: 760px) ${w(AVATAR_H.wide)}px, ${w(AVATAR_H.narrow)}px`;
}
