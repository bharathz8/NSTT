"use client";

import { memo, useEffect, useRef } from "react";
import styles from "./drive.module.css";

// A fixed seed keeps the mountain silhouettes identical on the server and client.
function randomSequence(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function ridge(heights: number[], seed: number, trees = false) {
  const random = randomSequence(seed);
  let path = "M-60 850";
  for (let i = 0; i < heights.length - 1; i++) {
    const a = heights[i]!,
      b = heights[i + 1]!;
    for (let j = 0; j < 50; j++) {
      const x = i * 100 + j * 2 - 60;
      const y = Math.round(
        a + ((b - a) * j) / 50 + 5 * Math.sin(x * 0.13) + 3 * Math.sin(x * 0.34) + random() * 5,
      );
      const h = Math.round(random() * 18);
      path += " L" + x + " " + y + (trees ? " l1 -" + h + " 2 " + h : "");
    }
  }
  return path + " V850Z";
}

// Alternate short flapping bursts with longer glides.
function wingShape(phase: number) {
  const burst = Math.max(0, Math.sin(phase * 0.11));
  const tip = -8 + 16 * burst * Math.sin(phase);
  const elbow = -6 + 6 * burst * Math.sin(phase + 0.75);
  return `M-20 ${tip} Q-8 ${elbow - 2} 0 0 Q8 ${elbow - 2} 20 ${tip}
    Q8 ${elbow + 2} 0 5 Q-8 ${elbow + 2} -20 ${tip}Z`;
}

const Landscape = memo(function Landscape() {
  const rand = randomSequence(251);
  return (
    <>
      <defs>
        <linearGradient id="driveSky" x2="0" y2="1">
          <stop stopColor="var(--top)" />
          <stop offset=".31" stopColor="var(--mid)" />
          <stop offset=".52" stopColor="var(--light)" />
        </linearGradient>
        <radialGradient id="shine">
          <stop stopColor="var(--light)" />
          <stop offset="1" stopColor="var(--light)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="asphalt" x2="0" y2="1">
          <stop stopColor="#b28678" />
          <stop offset=".3" stopColor="#495061" />
          <stop offset="1" stopColor="#182635" />
        </linearGradient>
        <linearGradient id="metal">
          <stop stopColor="#708296" />
          <stop offset=".15" stopColor="#e0d9cd" />
          <stop offset=".65" stopColor="#fff4de" />
          <stop offset="1" stopColor="#9d958f" />
        </linearGradient>
        <path
          id="fir"
          d="M-2 0V-27L-23 -21L-14 -33L-20 -32L-10 -46L-17 -43L-8 -58L-14 -55L-6 -70L-10 -68L0 -100L9 -70L6 -72L14 -54L8 -57L18 -40L11 -43L21 -30L14 -32L24 -21L2 -27V0Z"
        />
      </defs>
      <path fill="url(#driveSky)" d="M-60 -30H1500V840H-60Z" />
      <g className={styles.stars}>
        {Array.from({ length: 120 }, (_, i) => (
          <circle
            key={i}
            cx={Math.round(rand() * 1440)}
            cy={Math.round(rand() * 300)}
            r={i % 3 === 0 ? 1.6 : 0.8}
            data-twinkle={i % 6 === 0 ? "" : undefined}
            fill="white"
          />
        ))}
      </g>
      <circle cx="1060" cy="292" r="274" fill="url(#shine)" opacity=".75" />
      <circle cx="1060" cy="292" r="71" fill="var(--sun)" />
      <g fill="var(--light)" opacity=".48">
        <path data-cloud="" d="M620 223l208 -8 31 3 95 5zM1110 260l100 -6 32 -6 229 12z" />
        <path data-cloud="" d="M835 304l101 -8 99 8zM1120 178l207 -14 61 6z" />
      </g>

      <g fill="#172e41">
        {[
          [905, 210, 1],
          [953, 186, 0.7],
          [870, 177, 0.65],
          [933, 232, 0.52],
          [992, 202, 0.43],
        ].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path data-bird={s} d={wingShape(0)} />
          </g>
        ))}
      </g>
      <g data-depth="7">
        <path
          fill="var(--ridge)"
          d={ridge(
            [310, 270, 360, 320, 240, 190, 266, 312, 276, 343, 325, 390, 361, 290, 342, 240, 305],
            25,
          )}
        />
        <path
          fill="var(--hill)"
          opacity=".55"
          d={ridge(
            [420, 370, 328, 360, 410, 330, 310, 235, 330, 375, 405, 417, 380, 348, 257, 310, 220],
            83,
          )}
        />
      </g>
      <g data-depth="15">
        <path
          fill="var(--hill)"
          d={ridge(
            [320, 372, 402, 350, 295, 340, 380, 333, 348, 425, 450, 437, 414, 391, 375, 315, 260],
            62,
            true,
          )}
        />
        <path
          fill="var(--forest)"
          d={ridge(
            [390, 354, 391, 375, 346, 371, 320, 395, 419, 459, 474, 499, 461, 451, 397, 348, 350],
            52,
            true,
          )}
        />
        {Array.from({ length: 100 }, (_, i) => {
          const x = Math.round(610 + rand() * 900);
          const d = Math.abs(x - 1070);
          return (
            <use
              key={i}
              href="#fir"
              fill="var(--forest)"
              transform={`translate(${x} ${Math.round(530 - d * 0.29)}) scale(${(0.2 + (rand() * d) / 340).toFixed(2)})`}
            />
          );
        })}
      </g>
      <path fill="#092536" d="M-60 384 Q730 380 990 499 Q1180 531 1500 397V850H-60Z" />
      <g data-depth="26" fill="#092536">
        {Array.from({ length: 60 }, (_, i) => {
          const x = i < 30 ? Math.round(490 + rand() * 420) : Math.round(1250 + rand() * 245);
          return (
            <use
              key={i}
              href="#fir"
              transform={`translate(${x} 583) scale(${(0.65 + rand() * Math.min(1, Math.pow((x - 1070) / 330, 2)) * 2.7).toFixed(2)})`}
            />
          );
        })}
      </g>
    </>
  );
});

// Project a road cross-section at camera-space depth z. Both the lane width
// and its distance below the horizon shrink in proportion to 1/z.
function project(z: number, lateral: number) {
  const s = 1 / z;
  const center = 1040 + 110 * Math.sin(6.8 * (s - 0.23)) + 65 * Math.sin(28 * s) * Math.exp(-s * 7);
  return [center + lateral * s, 490 + 350 * s] as const;
}

function strip(left: number, right: number) {
  const points = (x: number) =>
    Array.from({ length: 121 }, (_, i) =>
      project(115 / (i || 0.01), x)
        .map((n) => n.toFixed(1))
        .join(","),
    );
  return [...points(left), ...points(right).reverse()].join(" ");
}

// Batch all the road markings by paint color instead of updating hundreds of SVG nodes.
function markerGeometry(phase: number) {
  let stripes = "",
    posts = "",
    bands = "",
    lights = "";

  for (let i = 0; i < 38; i++) {
    const z = 1 + i * 0.31 - phase;
    const [x, y] = project(z, 0);
    const [endX, endY] = project(z + 0.125, 0);
    const half = 5 / z;
    stripes += `M${(x - half).toFixed(2)} ${y.toFixed(2)}h${(2 * half).toFixed(2)}L${(endX + half).toFixed(2)} ${endY.toFixed(2)}h-${(2 * half).toFixed(2)}Z`;
    const width = (14 / z).toFixed(2);
    for (const side of [-560, 560]) {
      const left = (x + side / z).toFixed(2);
      posts += `M${left} ${y.toFixed(2)}v-${(97 / z).toFixed(2)}h${width}v${(97 / z).toFixed(2)}Z`;
      bands += `M${left} ${(y - 90 / z).toFixed(2)}h${width}v${(30 / z).toFixed(2)}h-${width}Z`;
      lights += `M${left} ${(y - 82 / z).toFixed(2)}h${width}v${(10 / z).toFixed(2)}h-${width}Z`;
    }
  }
  return [stripes, posts, bands, lights];
}

const Road = memo(function Road() {
  return (
    <>
      <polygon fill="#817061" points={strip(-545, 545)} />
      <polygon fill="url(#asphalt)" points={strip(-510, 510)} />
      {[-488, 478].map((x) => (
        <polygon key={x} fill="#fed99e" points={strip(x, x + 10)} />
      ))}
      <g data-marker="">
        <path fill="#fff1cf" />
        <path fill="#afafa8" />
        <path fill="#152938" />
        <path fill="#ffb050" />
      </g>
      {[-560, 560].map((x) => (
        <g key={x}>
          <polygon
            fill="#526073"
            points={strip(x, x + 14)}
            transform="translate(0 84) scale(1 .82857)"
          />
          <polygon
            fill="#ffd29c"
            points={strip(x, x + 3)}
            transform="translate(0 84) scale(1 .82857)"
          />
        </g>
      ))}
    </>
  );
});

function Vehicle() {
  return (
    <g transform="translate(1050 646) scale(.83)">
      <ellipse cy="0" rx="116" ry="13" fill="#061422" opacity=".72" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <rect x="59" y="-42" width="26" height="46" rx="6" fill="#071525" />
          <path d="M75 -63L90 -78H105Q111 -67 97 -65L80 -58" fill="#14263a" />
          <path d="M42 -120V-126H60L65 -116" stroke="#142333" strokeWidth="5" />
        </g>
      ))}
      <path
        d="M-86 -21L-88 -59L-70 -108Q-66 -120 -53 -120H53Q66 -120 70 -108L88 -59L86 -21Q83 -13 70 -13H-70Q-83 -13 -86 -21"
        fill="url(#metal)"
        stroke="#ffe6b3"
        strokeWidth="2"
      />
      <path d="M-74 -68L-62 -108H62L74 -68Q0 -61 -74 -68" fill="#102639" />
      <path d="M-61 -105H61L67 -84L32 -94L4 -82L-23 -88L-70 -77Z" fill="#415162" />
      <path d="M-71 -114H71L62 -107H-62Z" fill="#132335" />
      <path d="M-23 -111H23" stroke="#ff5136" strokeWidth="3" />
      <path d="M-88 -62L-35 -58H35L88 -62V-48H-88Z" fill="#192331" />
      <path
        d="M-82 -57L-48 -54L-42 -51M82 -57L48 -54L42 -51"
        fill="none"
        stroke="#ff311d"
        strokeWidth="8"
        style={{ filter: "drop-shadow(0 0 6px #f21)" }}
      />
      <path d="M-82 -57L-48 -54M82 -57L48 -54" stroke="#ffdbaf" strokeWidth="3" />
      <circle cy="-54" r="5" stroke="white" fill="none" />
      <rect x="-22" y="-42" width="44" height="13" rx="2" fill="#ffbf52" />
      <text y="-32" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#152334">
        NS
      </text>
      <path d="M-87 -26L-32 -22H32L87 -26L82 -10H-82Z" fill="#162432" />
      <path d="M-49 -16H49L42 -10H-42Z" fill="#9ba6ad" />
    </g>
  );
}

export default function HeroScene3D() {
  const scene = useRef<SVGSVGElement>(null);
  const elapsed = useRef(0);
  const offset = useRef(0);
  useEffect(() => {
    const svg = scene.current!;
    const hero = svg.parentElement!;
    const markers = svg.querySelectorAll<SVGPathElement>("[data-marker] path");
    // The posts repeat every 0.31 depth units. Cache only phases we actually display.
    const phaseCount = 180;
    const roadFrames: string[][] = [];
    let previousPhase = -1;
    const layers = svg.querySelectorAll<SVGGElement>("[data-depth]");
    const birds = svg.querySelectorAll<SVGPathElement>("[data-bird]");
    const clouds = svg.querySelectorAll<SVGPathElement>("[data-cloud]");
    const stars = svg.querySelectorAll<SVGCircleElement>("[data-twinkle]");
    let target = 0,
      inView = false,
      last = 0;
    let frame: number | null = null;
    function draw() {
      const t = elapsed.current;
      birds.forEach((bird, i) => {
        const flight = t * 0.32 - i * 0.08;
        const x = 110 + 158 * Math.sin(flight - 0.8);
        const y = 27 + 24 * Math.sin(flight * 2) + 7 * Math.sin(t * 1.5 + i);
        bird.setAttribute(
          "transform",
          `translate(${x} ${y}) rotate(${12 * Math.cos(flight * 2)}) scale(${bird.dataset.bird})`,
        );
        bird.setAttribute("d", wingShape(t * (9 + i * 0.43) + i * 7));
      });
      clouds.forEach((cloud, i) => {
        const drift = (i ? 58 : 90) * Math.sin(t * 0.16 + i * 2);
        cloud.setAttribute("transform", `translate(${drift} 0)`);
      });
      if (hero.dataset.sky === "Night") {
        stars.forEach((star, i) =>
          star.setAttribute("opacity", String(0.65 + 0.35 * Math.sin(t * 2 + i * 5))),
        );
      }
      const phase = Math.floor((((t * 0.32) % 0.31) / 0.31) * phaseCount);
      if (phase !== previousPhase) {
        const paths = (roadFrames[phase] ??= markerGeometry((phase * 0.31) / phaseCount));
        markers.forEach((path, i) => path.setAttribute("d", paths[i]!));
        previousPhase = phase;
      }
      layers.forEach((layer) => {
        const x = offset.current * Number(layer.dataset.depth);
        layer.style.transform = `translate3d(${x.toFixed(3)}px,0,0)`;
      });
    }
    draw();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function tick(now: number) {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const gentle = reducedMotion.matches;
      elapsed.current += dt * (gentle ? 0.5 : 1);
      const drift = Math.sin(elapsed.current * 0.65);
      const destination = gentle ? drift * 0.55 : target + drift * 0.85;
      offset.current += (destination - offset.current) * (1 - Math.exp(-4 * dt));
      draw();
      frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      target = 1 - (2 * e.clientX) / window.innerWidth;
    }
    function reset() {
      target = 0;
    }
    function stop() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      last = 0;
      reset();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
    }
    function syncPlayback() {
      if (!inView || document.hidden) {
        stop();
      } else if (frame === null) {
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", reset);
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) inView = entry.isIntersecting;
      syncPlayback();
    });
    // On phones the illustration occupies only the lower part of the hero.
    observer.observe(svg);

    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();

      document.removeEventListener("visibilitychange", syncPlayback);
      stop();
    };
  }, []);
  return (
    <svg
      ref={scene}
      className={styles.scene}
      viewBox="0 0 1440 840"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <Landscape />
      <Road />
      <Vehicle />
    </svg>
  );
}
