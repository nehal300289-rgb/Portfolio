/**
 * TEMPORARY ARTWORK — hand-coded SVG placeholders.
 *
 * Every illustration in this file is a stand-in drawn in code so the layout,
 * palette and mood can be judged. Each one is a self-contained component, so
 * it can be swapped for Nehal's own drawing (SVG or transparent PNG) without
 * touching the layout: keep the same viewBox / aspect ratio and the avatar
 * path will still line up.
 *
 * Ink lines use the shared #sb-wobble filter (see <SketchDefs />) to look
 * hand-drawn. All of these are decorative and hidden from assistive tech.
 */ const INK = "var(--sb-ink-soft)";
const wobble = {
  filter: "url(#sb-wobble)",
};
export function SketchDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      className="sb-defs"
    >
      <defs>
        <filter id="sb-wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="2"
            seed="7"
            result="n"
          />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" />
        </filter>
        <radialGradient id="sb-blush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--sb-pink)" stopOpacity="0.5" />
          <stop offset="60%" stopColor="var(--sb-lilac)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--sb-lilac)" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
function Sparkle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      className="sb-m-sparkle"
      style={{ animationDelay: `${-((x * 7) % 5)}s` }}
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -9 Q1.2 -1.2 9 0 Q1.2 1.2 0 9 Q-1.2 1.2 -9 0 Q-1.2 -1.2 0 -9Z"
      fill="none"
      stroke={INK}
      strokeWidth={1.3 / s}
      strokeLinejoin="round"
    />
  );
}
function Flower({
  x,
  y,
  h,
  color,
}: {
  x: number;
  y: number;
  h: number;
  color: string;
}) {
  return (
    <g className="sb-m-grass" style={{ animationDelay: `${-(x % 4)}s` }}>
      <path
        d={`M${x} ${y} q-3 ${-h / 2} 1 ${-h}`}
        stroke="var(--sb-teal)"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={x + 1} cy={y - h - 3} r="4.6" fill={color} />
      <circle cx={x + 1} cy={y - h - 3} r="1.5" fill="var(--sb-paper-card)" />
    </g>
  );
}
function Tuft({ x, y }: { x: number; y: number }) {
  return (
    <path
      className="sb-m-grass"
      style={{ animationDelay: `${-(x % 4)}s` }}
      d={`M${x - 6} ${y} q1 -8 -2 -12 M${x} ${y} q0 -10 1 -15 M${x + 6} ${y} q0 -7 4 -11`}
      stroke="var(--sb-teal)"
      strokeWidth="1.4"
      fill="none"
      strokeLinecap="round"
    />
  );
}
export function WelcomeScene() {
  return (
    <svg
      className="sb-scene-art"
      viewBox="0 0 440 400"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="235" cy="185" rx="200" ry="160" fill="url(#sb-blush)" />
      <path
        d="M-10 290 C50 230 130 205 215 235 S360 262 450 215 V410 H-10Z"
        fill="var(--sb-teal-wash)"
        opacity="0.9"
      />
      <path
        d="M-10 290 C50 230 130 205 215 235 S360 262 450 215"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        strokeLinecap="round"
        style={wobble}
      />
      <g className="sb-m-tree" style={wobble}>
        <path
          d="M94 238 C95 222 93 208 95 192"
          stroke={INK}
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M66 190 C52 180 58 158 74 158 C72 140 96 132 106 146 C122 138 138 154 128 170 C140 182 128 200 112 196 C102 206 78 204 66 190Z"
          fill="var(--sb-teal)"
          fillOpacity="0.55"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M82 176 q8 -8 16 -2 M98 186 q8 -5 14 0"
          stroke={INK}
          strokeWidth="1.1"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>
      <g className="sb-m-bush" style={wobble}>
        <path
          d="M362 246 C352 240 356 224 368 226 C370 214 388 212 392 224 C404 222 410 238 400 246Z"
          fill="var(--sb-teal)"
          fillOpacity="0.45"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M-10 318 C70 286 170 282 250 300 S390 322 450 296 V410 H-10Z"
        fill="var(--sb-sand)"
      />
      <path
        d="M-10 318 C70 286 170 282 250 300 S390 322 450 296"
        fill="none"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinecap="round"
        style={wobble}
      />
      <g className="sb-m-leaves" fill="var(--sb-teal)" fillOpacity="0.7">
        <path d="M112 178 q5 -5 9 0 q-4 5 -9 0Z" />
        <path d="M84 184 q5 -5 9 0 q-4 5 -9 0Z" />
        <path d="M120 164 q4 -4 8 0 q-4 4 -8 0Z" />
      </g>
      <Tuft x={182} y={300} />
      <Tuft x={330} y={316} />
      <Tuft x={30} y={316} />
      <Flower x={58} y={318} h={20} color="var(--sb-lilac)" />
      <Flower x={76} y={312} h={14} color="var(--sb-pink)" />
      <Flower x={392} y={318} h={16} color="var(--sb-lilac)" />
      <Sparkle x={52} y={96} s={0.9} />
      <Sparkle x={398} y={150} s={0.7} />
      <Sparkle x={372} y={58} s={1.1} />
    </svg>
  );
}
export function SkySketch() {
  return (
    <svg
      className="sb-sky-art"
      viewBox="0 0 1440 140"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="230" cy="34" rx="210" ry="58" fill="var(--sb-teal-wash)" />
      <ellipse
        cx="1210"
        cy="30"
        rx="230"
        ry="56"
        fill="var(--sb-pink)"
        opacity="0.7"
      />
      <ellipse
        cx="760"
        cy="22"
        rx="190"
        ry="44"
        fill="var(--sb-lilac)"
        opacity="0.6"
      />
      <circle cx="560" cy="40" r="26" fill="var(--sb-pink)" />
      <circle
        cx="560"
        cy="40"
        r="26"
        fill="none"
        stroke={INK}
        strokeWidth="1.4"
        style={wobble}
      />
      <g
        style={wobble}
        fill="var(--sb-paper-card)"
        stroke={INK}
        strokeWidth="1.4"
        strokeLinejoin="round"
      >
        <path className="sb-m-cloud sb-m-cloud-a" d="M120 58 C112 46 128 34 142 42 C146 28 172 26 178 42 C192 38 202 52 192 60 Z" />
        <path className="sb-m-cloud sb-m-cloud-b" d="M880 52 C872 42 886 30 900 38 C906 24 930 24 936 38 C950 34 958 48 948 54 Z" />
        <path className="sb-m-cloud sb-m-cloud-c" d="M1300 62 C1294 52 1306 42 1318 48 C1322 36 1342 36 1346 48 C1358 46 1364 58 1356 64 Z" />
      </g>
      <g className="sb-m-kite" style={wobble}>
        <path
          d="M670 18 L694 40 L672 66 L648 42 Z"
          fill="var(--sb-teal)"
          fillOpacity="0.55"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M670 18 L672 66 M648 42 L694 40"
          stroke={INK}
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          d="M672 66 C676 78 662 82 666 92 C670 100 684 98 688 104"
          fill="none"
          stroke={INK}
          strokeWidth="1.2"
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
      </g>
      <Sparkle x={330} y={30} s={0.8} />
      <Sparkle x={1040} y={46} s={0.9} />
      <Sparkle x={460} y={64} s={0.6} />
      <Sparkle x={1100} y={18} s={0.6} />
      <g
        fill="none"
        stroke={INK}
        strokeWidth="1.3"
        strokeLinecap="round"
      >
        <g className="sb-m-bird">
          <path d="M990 30 q6 -6 12 0 q6 -6 12 0" />
        </g>
        <g className="sb-m-bird sb-m-bird-b">
          <path d="M760 66 q5 -5 10 0 q5 -5 10 0" />
        </g>
      </g>
    </svg>
  );
}
export function Signpost({ label }: { label: string }) {
  return (
    <svg
      className="sb-signpost"
      viewBox="0 0 150 170"
      aria-hidden="true"
      focusable="false"
    >
      <g style={wobble}>
        <path
          d="M70 168 C71 120 69 70 71 14"
          stroke={INK}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M18 34 L118 30 L138 48 L120 66 L20 68Z"
          fill="var(--sb-paper-card)"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M52 168 q10 -8 18 -2 q10 -8 20 2"
          stroke="var(--sb-teal)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <text x="72" y="57" textAnchor="middle" className="sb-signpost-text">
        {label}
      </text>
    </svg>
  );
}
export function PaperPlane() {
  return (
    <svg
      className="sb-plane"
      viewBox="0 0 220 110"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 92 C40 100 70 84 72 62 C74 44 52 40 50 56 C48 74 92 82 150 44"
        fill="none"
        stroke={INK}
        strokeWidth="1.4"
        strokeDasharray="2 7"
        strokeLinecap="round"
        opacity="0.75"
      />
      <g className="sb-m-plane" style={wobble}>
        <path
          d="M158 40 L212 12 L190 62 L178 46Z"
          fill="var(--sb-paper-card)"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M212 12 L178 46 L176 64 L186 54"
          fill="var(--sb-pink)"
          fillOpacity="0.7"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
export function PencilDoodle() {
  return (
    <svg
      className="sb-doodle"
      viewBox="0 0 90 90"
      aria-hidden="true"
      focusable="false"
    >
      <g style={wobble}>
        <path
          d="M18 62 L58 16 L72 28 L32 74 L14 78Z"
          fill="var(--sb-pink)"
          fillOpacity="0.55"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M18 62 L32 74 M50 25 L64 37"
          stroke={INK}
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M14 78 L20 71"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M40 84 q12 -6 22 0 q8 4 16 -2"
          stroke={INK}
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>
    </svg>
  );
}
export function IdeaDoodle() {
  return (
    <svg
      className="sb-doodle"
      viewBox="0 0 80 100"
      aria-hidden="true"
      focusable="false"
    >
      <g style={wobble}>
        <path
          d="M40 18 C22 18 14 34 20 48 C24 56 30 60 31 70 H49 C50 60 56 56 60 48 C66 34 58 18 40 18Z"
          fill="var(--sb-lilac)"
          fillOpacity="0.5"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M32 77 H48 M34 84 H46"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M40 6 V10 M12 22 L16 25 M68 22 L64 25"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
export function DiscoveryMark() {
  return (
    <svg
      className="sb-discovery-mark"
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M10 1 Q11.4 8.6 19 10 Q11.4 11.4 10 19 Q8.6 11.4 1 10 Q8.6 8.6 10 1Z"
        fill="currentColor"
      />
    </svg>
  );
}
export function GlassBackdrop({ variant }: { variant: string }) {
  // Hills fade out towards the sides and bottom (feathered mask); the round
  // shapes keep their crisp ink edge where they poke out past the glass.
  const fade = `sb-fade-${variant}`;
  const hills = {
    mask: `url(#${fade})`,
  };
  return (
    <svg
      className="sb-backdrop"
      data-variant={variant}
      viewBox="0 0 800 500"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter
          id={`${fade}-blur`}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <mask
          id={fade}
          maskUnits="userSpaceOnUse"
          x="-40"
          y="-40"
          width="880"
          height="580"
        >
          <rect
            x="60"
            y="-200"
            width="680"
            height="672"
            fill="#fff"
            filter={`url(#${fade}-blur)`}
          />
        </mask>
      </defs>
      {variant === "meadow" && (
        <>
          <circle cx="700" cy="74" r="92" fill="var(--sb-pink)" />
          <circle
            cx="700"
            cy="74"
            r="92"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            style={wobble}
          />
          <circle cx="78" cy="120" r="66" fill="var(--sb-lilac)" />
          <g style={hills}>
            <path
              d="M-20 420 C80 290 220 270 330 340 S560 420 640 370 S780 320 830 350 V520 H-20Z"
              fill="var(--sb-teal)"
              opacity="0.55"
            />
            <path
              d="M-20 470 C120 410 300 425 430 455 S700 465 830 425 V520 H-20Z"
              fill="var(--sb-sand)"
            />
            <path
              d="M-20 420 C80 290 220 270 330 340 S560 420 640 370 S780 320 830 350"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
              style={wobble}
            />
          </g>
        </>
      )}
      {variant === "dusk" && (
        <>
          <circle
            cx="96"
            cy="96"
            r="84"
            fill="var(--sb-maroon)"
            opacity="0.3"
          />
          <circle
            cx="96"
            cy="96"
            r="84"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            style={wobble}
          />
          <circle cx="716" cy="150" r="60" fill="var(--sb-pink)" />
          <g style={hills}>
            <path
              d="M-20 300 C120 220 260 250 360 300 S600 360 830 250 V520 H-20Z"
              fill="var(--sb-lilac)"
              opacity="0.9"
            />
            <path
              d="M-20 440 C160 360 340 380 480 430 S720 440 830 390 V520 H-20Z"
              fill="var(--sb-teal)"
              opacity="0.5"
            />
            <path
              d="M-20 300 C120 220 260 250 360 300 S600 360 830 250"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
              style={wobble}
            />
          </g>
        </>
      )}
      {variant === "garden" && (
        <>
          <circle cx="704" cy="96" r="78" fill="var(--sb-pink)" />
          <circle
            cx="704"
            cy="96"
            r="78"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            style={wobble}
          />
          <circle cx="90" cy="400" r="84" fill="var(--sb-lilac)" />
          <g style={hills}>
            <path
              d="M-20 260 C100 160 240 170 340 240 S520 330 620 270 S760 200 830 240 V520 H-20Z"
              fill="var(--sb-teal)"
              opacity="0.42"
            />
            <path
              d="M-20 260 C100 160 240 170 340 240 S520 330 620 270 S760 200 830 240"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
              style={wobble}
            />
          </g>
        </>
      )}
      {variant === "shore" && (
        <>
          <circle cx="92" cy="110" r="88" fill="var(--sb-lilac)" />
          <circle
            cx="716"
            cy="170"
            r="76"
            fill="var(--sb-maroon)"
            opacity="0.28"
          />
          <circle
            cx="716"
            cy="170"
            r="76"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            style={wobble}
          />
          <circle cx="430" cy="40" r="46" fill="var(--sb-pink)" />
          <g style={hills}>
            <path
              d="M-20 380 C140 300 300 330 420 370 S680 400 830 320 V520 H-20Z"
              fill="var(--sb-teal)"
              opacity="0.5"
            />
            <path
              d="M-20 380 C140 300 300 330 420 370 S680 400 830 320"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
              style={wobble}
            />
          </g>
        </>
      )}
    </svg>
  );
}
export function CrossingGround() {
  return (
    <svg
      className="sb-crossing-ground"
      viewBox="0 0 1000 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 120 C140 60 300 70 440 100 S760 130 1000 70 V160 H0Z"
        fill="var(--sb-teal-wash)"
        opacity="0.85"
      />
      <path
        d="M0 140 C200 100 380 110 560 130 S860 140 1000 110 V160 H0Z"
        fill="var(--sb-sand)"
      />
      <path
        d="M0 120 C140 60 300 70 440 100 S760 130 1000 70"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        strokeLinecap="round"
        style={wobble}
      />
    </svg>
  );
}
export function StampDoodle() {
  return (
    <svg
      className="sb-stamp"
      viewBox="0 0 80 96"
      aria-hidden="true"
      focusable="false"
    >
      <g style={wobble}>
        <rect
          x="6"
          y="6"
          width="68"
          height="84"
          rx="3"
          fill="var(--sb-teal-wash)"
          stroke={INK}
          strokeWidth="1.6"
          strokeDasharray="3 4"
        />
        <path
          d="M16 70 C26 50 36 48 44 58 S60 66 66 54 V80 H16Z"
          fill="var(--sb-teal)"
          fillOpacity="0.6"
        />
        <circle
          cx="54"
          cy="30"
          r="9"
          fill="var(--sb-pink)"
          stroke={INK}
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}
