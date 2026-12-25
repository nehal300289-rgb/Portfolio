import type { PoseId } from "@/components/sketchbook/poses";

/**
 * Where the moving parts are in each drawing, measured on the artwork.
 * Points are [x, y] as a share of the image's width and height, y downwards.
 * Angles are radians. If a drawing is replaced, re-measure its entry.
 */
export type Rig = {
  neck: [number, number];
  /** the neck blends from "moves with the head" to "stays" between these */
  neckTop: number;
  neckBottom: number;
  face: [number, number];
  chest: [number, number];
  hip: number;
  ground: number;
  /** x of the gap between the legs, at the hip and at the feet */
  legs: [number, number];
  canWalk: boolean;
  /** open eyes only; `tilt` is how much the eye line slopes */
  eyes?: {
    left: [number, number];
    right: [number, number];
    size: [number, number];
    tilt: number;
    skin: [number, number];
  };
  /** the part that gestures: x/y box with soft edges, turning around a pivot */
  arm?: {
    pivot: [number, number];
    x: [number, number];
    y: [number, number];
    soft: number;
  };
  /** a small area that moves a little: a writing hand, a held card */
  prop?: { at: [number, number]; radius: number };
};

export const RIGS: Record<PoseId, Rig> = {
  wave: {
    neck: [0.55, 0.205],
    neckTop: 0.175,
    neckBottom: 0.235,
    face: [0.57, 0.12],
    chest: [0.5, 0.36],
    hip: 0.55,
    ground: 0.985,
    legs: [0.47, 0.54],
    canWalk: true,
    eyes: {
      left: [0.498, 0.1015],
      right: [0.648, 0.1175],
      size: [0.0135, 0.0062],
      tilt: 0.36,
      skin: [0.485, 0.114],
    },
    arm: {
      pivot: [0.16, 0.31],
      x: [-0.3, 0.295],
      y: [0.14, 0.29],
      soft: 0.02,
    },
  },
  point: {
    neck: [0.525, 0.262],
    neckTop: 0.235,
    neckBottom: 0.285,
    face: [0.525, 0.18],
    chest: [0.5, 0.4],
    hip: 0.53,
    ground: 0.965,
    legs: [0.53, 0.485],
    canWalk: true,
    eyes: {
      left: [0.497, 0.1785],
      right: [0.5535, 0.1675],
      size: [0.0135, 0.0062],
      tilt: -0.32,
      skin: [0.5, 0.188],
    },
    arm: {
      pivot: [0.65, 0.36],
      x: [0.66, 1.3],
      y: [0.1, 0.42],
      soft: 0.05,
    },
  },
  think: {
    neck: [0.465, 0.268],
    neckTop: 0.235,
    neckBottom: 0.3,
    face: [0.465, 0.18],
    chest: [0.46, 0.4],
    hip: 0.53,
    ground: 0.965,
    legs: [0.45, 0.47],
    canWalk: true,
    eyes: {
      left: [0.4425, 0.1615],
      right: [0.4935, 0.1815],
      size: [0.0128, 0.0082],
      tilt: 0.48,
      skin: [0.446, 0.1735],
    },
  },
  sketch: {
    neck: [0.51, 0.548],
    neckTop: 0.525,
    neckBottom: 0.565,
    face: [0.525, 0.485],
    chest: [0.49, 0.64],
    hip: 0.78,
    ground: 0.965,
    legs: [0.5, 0.5],
    canWalk: false,
    prop: { at: [0.452, 0.682], radius: 0.05 },
  },
  postcard: {
    neck: [0.485, 0.255],
    neckTop: 0.232,
    neckBottom: 0.275,
    face: [0.49, 0.18],
    chest: [0.485, 0.4],
    hip: 0.53,
    ground: 0.965,
    legs: [0.48, 0.49],
    canWalk: true,
    eyes: {
      left: [0.466, 0.167],
      right: [0.5185, 0.1805],
      size: [0.0135, 0.0068],
      tilt: 0.35,
      skin: [0.467, 0.1775],
    },
    prop: { at: [0.485, 0.335], radius: 0.1 },
  },
};
