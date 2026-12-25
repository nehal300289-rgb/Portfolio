"use client";

import Image from "next/image";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type RefObject,
} from "react";
import {
  POSES,
  STRIDE_PX,
  poseSizes,
  type Pose,
  type PoseId,
} from "@/components/sketchbook/poses";
import { RIGS } from "@/components/sketchbook/rigs";
import { useStill } from "@/components/sketchbook/store";

/**
 * Nehal's drawings, brought to life.
 *
 * The artwork is never redrawn: a small WebGL program bends the original
 * image a little every frame, using the positions in rigs.ts. She breathes,
 * blinks, looks towards the pointer, lets her hair follow a moment later,
 * waves, writes, and takes steps when the stage moves her along the trail.
 *
 * The plain images underneath are the fallback: they show with reduced
 * motion, when motion is paused, or when WebGL 2 is not available.
 */
export type Motion = {
  /** the stage is moving her */
  walking: boolean;
  /** px moved since the last drawn frame */
  distance: number;
  /** set to 1 for a small hop */
  hop: number;
};

/** Room around the drawing so a raised hand is never cut off (share of size). */
const PAD_X = 0.2;
const PAD_Y = 0.08;

const VERTEX = `#version 300 es
in vec2 corner;
out vec2 uv;
uniform vec2 pad;
void main() {
  uv = mix(-pad, 1.0 + pad, corner);
  gl_Position = vec4(corner.x * 2.0 - 1.0, 1.0 - corner.y * 2.0, 0.0, 1.0);
}`;

// Works backwards: for each pixel on screen, find the spot in the drawing
// that has moved there. p is in image heights, so rotations stay true.
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D art;
uniform float aspect, hip, ground, breath, squash, lean, roll;
uniform float headAngle, hairLag, hairTime, armAngle, armSoft, blink, eyeTilt;
uniform vec2 neck, neckSpan, face, chest, legs, look, steps, armPivot, armX, armY;
uniform vec2 eyeLeft, eyeRight, eyeSize, eyeSkin, prop, propMove;
uniform float propRadius;

vec2 turn(vec2 p, vec2 pivot, float angle) {
  float s = sin(angle), c = cos(angle);
  p -= pivot;
  return pivot + vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
}

vec4 closeEye(vec4 base, vec2 p, vec2 eye) {
  vec2 d = p - eye;
  d.y -= eyeTilt * d.x;
  d /= eyeSize;
  float inside = 1.0 - smoothstep(0.8, 1.15, length(d));
  float edge = mix(-1.3, 0.55 - 0.35 * d.x * d.x, blink);
  float lid = inside * (1.0 - smoothstep(edge - 0.12, edge + 0.12, d.y));
  float lash = inside * (1.0 - smoothstep(0.12, 0.34, abs(d.y - edge)));
  vec3 skin = texture(art, eyeSkin).rgb * 0.95;
  vec3 result = mix(base.rgb, skin, lid);
  result = mix(result, vec3(0.16, 0.09, 0.07), lash * 0.85 * smoothstep(0.1, 0.5, blink));
  return vec4(result, base.a);
}

void main() {
  vec2 p = vec2(uv.x * aspect, uv.y);
  float up = max(0.0, ground - p.y);

  // whole body: a springy stretch, a lean, a shift of weight while walking
  p.y = ground - (ground - p.y) / squash;
  p.x = chest.x + (p.x - chest.x) * mix(1.0, squash, 0.6);
  p.x -= lean * up * up;
  float upper = 1.0 - smoothstep(hip - 0.06, hip + 0.06, p.y);
  p = turn(p, vec2(chest.x, hip), roll * upper);

  // legs: each foot lifts in turn, and the trouser leg folds with it
  float low = smoothstep(hip, ground - 0.03, p.y);
  float gap = mix(legs.x, legs.y, low);
  float side = smoothstep(gap - 0.012, gap + 0.012, p.x);
  float lift = mix(steps.x, steps.y, side);
  p.y += lift * 0.05 * low;
  p.x += (side * 2.0 - 1.0) * lift * 0.012 * sin(low * 3.1416);
  p.y += (steps.x + steps.y) * 0.007 * (1.0 - low);

  // breathing: the chest widens and the shoulders rise
  float ribs = exp(-pow((p.y - chest.y) / 0.11, 2.0));
  p.x = chest.x + (p.x - chest.x) / (1.0 + 0.016 * breath * ribs);
  p.y += 0.0042 * breath * (1.0 - smoothstep(chest.y - 0.05, hip, p.y));

  // the gesturing arm
  float arm = smoothstep(armX.x - armSoft, armX.x + armSoft, p.x)
    * (1.0 - smoothstep(armX.y - armSoft, armX.y + armSoft, p.x))
    * smoothstep(armY.x - 0.015, armY.x + 0.015, p.y)
    * (1.0 - smoothstep(armY.y - 0.04, armY.y + 0.04, p.y));
  p = turn(p, armPivot, armAngle * arm);

  // a held thing: the pencil hand, the postcard
  p -= propMove * (1.0 - smoothstep(propRadius * 0.45, propRadius, distance(p, prop)));

  // head: tilts on the neck; the face turns further than the hair around it,
  // which is what makes a flat drawing read as round
  float head = (1.0 - smoothstep(neckSpan.x, neckSpan.y, p.y)) * (1.0 - arm);
  p = turn(p, neck, headAngle * head);
  float r = distance(p, face);
  p -= look * head * (0.009 * exp(-pow(r / 0.06, 2.0)) + 0.002);
  float hair = head * smoothstep(0.055, 0.12, r);
  p.x += hair * (hairLag * (neck.y - p.y + 0.05) + 0.0022 * sin(hairTime + p.y * 42.0 + p.x * 17.0));
  p.y += hair * 0.0012 * sin(hairTime * 1.3 + p.x * 50.0);

  vec2 at = vec2(p.x / aspect, p.y);
  if (at.x < 0.0 || at.x > 1.0 || at.y < 0.0 || at.y > 1.0) {
    color = vec4(0.0);
    return;
  }
  color = texture(art, at);
  if (blink > 0.01 && color.a > 0.9) {
    color = closeEye(color, p, eyeLeft);
    color = closeEye(color, p, eyeRight);
  }
}`;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  console.warn("Avatar animation is off:", gl.getProgramInfoLog(program));
  return null;
}

/** A damped spring: things overshoot a little and settle, like bodies do. */
class Spring {
  value: number;
  speed = 0;
  constructor(
    private stiffness: number,
    private damping: number,
    start = 0,
  ) {
    this.value = start;
  }
  step(target: number, dt: number) {
    this.speed +=
      ((target - this.value) * this.stiffness - this.speed * this.damping) * dt;
    this.value += this.speed * dt;
    return this.value;
  }
}

const STILL_MOTION: Motion = { walking: false, distance: 0, hop: 0 };
const FILL: CSSProperties = { left: 0, top: 0, width: "100%", height: "100%" };

export default function LivingAvatar({
  pose,
  poses,
  styleFor,
  alt = "",
  motion,
}: {
  pose: PoseId;
  poses: PoseId[];
  /** where a pose's image sits; by default it fills the parent */
  styleFor?: (pose: Pose) => CSSProperties;
  alt?: string;
  motion?: RefObject<Motion>;
}) {
  const still = useStill();
  const rootRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const poseRef = useRef(pose);
  const changePoseRef = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    if (poseRef.current === pose) return;
    poseRef.current = pose;
    changePoseRef.current();
  }, [pose]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (still || !root || !canvas) return;
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true });
    const program = gl && createProgram(gl);
    if (!gl || !program) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    gl.useProgram(program);
    const corner = gl.getAttribLocation(program, "corner");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

    const places = new Map<string, WebGLUniformLocation | null>();
    const place = (name: string) => {
      if (!places.has(name))
        places.set(name, gl.getUniformLocation(program, name));
      return places.get(name) ?? null;
    };
    const set = (name: string, value: number) =>
      gl.uniform1f(place(name), value);
    const set2 = (name: string, x: number, y: number) =>
      gl.uniform2f(place(name), x, y);

    let stopped = false;
    const textures = new Map<PoseId, WebGLTexture>();
    root
      .querySelectorAll<HTMLImageElement>("img[data-pose]")
      .forEach((image) => {
        const upload = () => {
          if (stopped || gl.isContextLost() || !image.naturalWidth) return;
          const texture = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            image,
          );
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(
            gl.TEXTURE_2D,
            gl.TEXTURE_MIN_FILTER,
            gl.LINEAR_MIPMAP_LINEAR,
          );
          gl.texParameteri(
            gl.TEXTURE_2D,
            gl.TEXTURE_WRAP_S,
            gl.CLAMP_TO_EDGE,
          );
          gl.texParameteri(
            gl.TEXTURE_2D,
            gl.TEXTURE_WRAP_T,
            gl.CLAMP_TO_EDGE,
          );
          textures.set(image.dataset.pose as PoseId, texture);
        };
        image.decode().then(upload, () => {});
      });

    const headTilt = new Spring(60, 9);
    const hair = new Spring(38, 5);
    const lookX = new Spring(40, 10);
    const lookY = new Spring(40, 10);
    const stretch = new Spring(210, 13, 1);
    const walk = new Spring(70, 15);
    const waveSize = new Spring(50, 11);

    let time = 0;
    let last = 0;
    let frame = 0;
    let stride = 0;
    let blinkAt = 1.4;
    let blinkFor = 0;
    let waveUntil = 2.6;
    let nextWave = 7.5;
    let onScreen = true;
    let box = { width: 0, height: 0 };
    const pointer = { x: 0, y: 0, seen: -10 };

    const draw = (dt: number) => {
      const id = poseRef.current;
      const texture = textures.get(id);
      const src = POSES[id].src;
      if (!texture || !box.width) {
        delete root.dataset.live;
        return;
      }
      const rig = RIGS[id];
      const aspect = src.width / src.height;
      const act = motion?.current ?? STILL_MOTION;
      time += dt;

      // walking
      const walked = walk.step(act.walking && rig.canWalk ? 1 : 0, dt);
      stride += Math.min(
        dt * 13,
        (Math.abs(act.distance) / STRIDE_PX) * Math.PI * 2,
      );
      act.distance = 0;
      const step = Math.sin(stride);
      const amount = Math.max(0, walked);
      if (act.hop) {
        act.hop = 0;
        stretch.speed += 1.7;
        waveUntil = time + 1.6;
      }

      // where she looks: at the pointer while it moves, else idly around
      let targetX = Math.sin(time * 0.43) * 0.35 + Math.sin(time * 0.19) * 0.3;
      let targetY = Math.sin(time * 0.31 + 1) * 0.25;
      if (time - pointer.seen < 4) {
        const r = canvas.getBoundingClientRect();
        const clamp = (n: number) => Math.max(-1, Math.min(1, n));
        targetX = clamp((pointer.x - r.left - r.width / 2) / 420);
        targetY = clamp((pointer.y - r.top - r.height * 0.25) / 360);
      }
      const x = lookX.step(targetX, dt);
      const y = lookY.step(targetY, dt);
      const angle = headTilt.step(
        x * 0.055 + Math.sin(time * 0.8) * 0.012 + step * amount * 0.035,
        dt,
      );
      const follow = hair.step(angle, dt);

      // blinking: quick, irregular, sometimes twice
      if (time > blinkAt) {
        blinkFor = 0.17;
        blinkAt = time + (Math.random() < 0.18 ? 0.3 : 2 + Math.random() * 3.6);
      }
      blinkFor = Math.max(0, blinkFor - dt);
      const blink = rig.eyes ? Math.sin((blinkFor / 0.17) * Math.PI) : 0;

      // waving in bursts, with rests between
      if (time > nextWave) {
        waveUntil = time + 1.9;
        nextWave = time + 7 + Math.random() * 4;
      }
      const waving = waveSize.step(time < waveUntil ? 1 : 0, dt);
      const armAngle =
        id === "wave"
          ? waving * 0.24 * Math.sin(time * 10.5) + Math.sin(time * 1.6) * 0.02
          : Math.sin(time * 1.5) * 0.02 +
            Math.max(0, Math.sin(time * 0.9)) *
              Math.sin(time * 6) *
              0.022;

      const writing = Math.max(0, Math.sin(time * 0.75) + 0.35);
      const propX =
        id === "sketch" ? Math.sin(time * 9) * 0.0035 * Math.min(1, writing) : 0;
      const propY =
        id === "sketch"
          ? Math.sin(time * 13 + 1) * 0.002 * Math.min(1, writing)
          : Math.sin(time * 1.7) * 0.003;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      const point = (name: string, [px, py]: [number, number]) =>
        set2(name, px * aspect, py);
      set2("pad", PAD_X, PAD_Y);
      set("aspect", aspect);
      set("hip", rig.hip);
      set("ground", rig.ground);
      point("neck", rig.neck);
      set2("neckSpan", rig.neckTop, rig.neckBottom);
      point("face", rig.face);
      point("chest", rig.chest);
      set2("legs", rig.legs[0] * aspect, rig.legs[1] * aspect);
      set("breath", Math.sin(time * 1.9) + 0.25 * Math.sin(time * 3.8));
      set("squash", Math.max(0.8, Math.min(1.2, stretch.step(1, dt))));
      set("lean", Math.sin(time * 0.6) * 0.008 + step * amount * 0.02);
      set("roll", step * amount * 0.028);
      set2(
        "steps",
        Math.max(0, step) * amount,
        Math.max(0, -step) * amount,
      );
      set2("look", x, y);
      set("headAngle", angle);
      set("hairLag", (follow - angle) * 1.6);
      set("hairTime", time * 1.7);
      set("blink", blink);
      if (rig.eyes) {
        point("eyeLeft", rig.eyes.left);
        point("eyeRight", rig.eyes.right);
        set2("eyeSize", rig.eyes.size[0], rig.eyes.size[1]);
        set2("eyeSkin", rig.eyes.skin[0], rig.eyes.skin[1]);
        set("eyeTilt", rig.eyes.tilt);
      }
      set("armAngle", rig.arm ? armAngle : 0);
      // an empty box when there is no gesturing arm
      const arm = rig.arm ?? {
        pivot: [0, 0] as [number, number],
        x: [9, 9] as [number, number],
        y: [0, 1] as [number, number],
        soft: 0.01,
      };
      point("armPivot", arm.pivot);
      set2("armX", arm.x[0] * aspect, arm.x[1] * aspect);
      set2("armY", arm.y[0], arm.y[1]);
      set("armSoft", arm.soft * aspect);
      point("prop", rig.prop?.at ?? [0, 0]);
      set("propRadius", rig.prop?.radius ?? 0.001);
      set2("propMove", rig.prop ? propX : 0, rig.prop ? propY : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      root.dataset.live = "";
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      // a long gap (hidden tab) must not become one big jump
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (dt > 0) draw(dt);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!onScreen) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const fit = () => {
      box = { width: canvas.clientWidth, height: canvas.clientHeight };
      const scale = Math.min(3, Math.max(2, window.devicePixelRatio * 1.5));
      canvas.width = Math.max(1, Math.round(box.width * scale));
      canvas.height = Math.max(1, Math.round(box.height * scale));
    };
    const resize = new ResizeObserver(() => {
      fit();
      draw(0);
    });
    resize.observe(canvas);
    fit();

    // A new pose lands with a small bounce, so it reads as a movement.
    changePoseRef.current = () => {
      stretch.value = 0.93;
      if (poseRef.current === "wave") waveUntil = time + 2.4;
      fit();
      draw(0);
    };

    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      run();
    });
    seen.observe(canvas);
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.seen = time;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    const onLost = () => {
      cancelAnimationFrame(frame);
      onScreen = false;
      delete root.dataset.live;
    };
    canvas.addEventListener("webglcontextlost", onLost);
    run();

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      changePoseRef.current = () => {};
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("webglcontextlost", onLost);
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      delete root.dataset.live;
    };
  }, [still, motion]);

  return (
    <span className="sb-live" ref={rootRef}>
      {poses.map((id) => (
        <Image
          key={id}
          className="sb-pose"
          data-pose={id}
          data-active={id === pose || undefined}
          src={POSES[id].src}
          alt={id === pose ? alt : ""}
          style={styleFor?.(POSES[id]) ?? FILL}
          sizes={poseSizes(POSES[id])}
          loading="eager"
          draggable={false}
        />
      ))}
      <span
        className="sb-live-box"
        style={styleFor?.(POSES[pose]) ?? FILL}
        aria-hidden="true"
      >
        <canvas
          ref={canvasRef}
          style={{
            left: `${-PAD_X * 100}%`,
            top: `${-PAD_Y * 100}%`,
            width: `${(1 + 2 * PAD_X) * 100}%`,
            height: `${(1 + 2 * PAD_Y) * 100}%`,
          }}
        />
      </span>
    </span>
  );
}
