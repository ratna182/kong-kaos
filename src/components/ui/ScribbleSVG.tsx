type ScribbleKind = "crown" | "arrow-curve" | "underline";

const PATHS: Record<ScribbleKind, { viewBox: string; d: string }> = {
  crown: {
    viewBox: "0 0 64 48",
    d: "M4 40 L10 12 L22 28 L32 6 L42 28 L54 12 L60 40 Z",
  },
  "arrow-curve": {
    viewBox: "0 0 80 60",
    d: "M4 8 C 30 4, 60 20, 70 48 M70 48 L58 40 M70 48 L62 56",
  },
  underline: {
    viewBox: "0 0 160 16",
    d: "M4 10 C 40 2, 100 14, 156 6",
  },
};

type ScribbleSVGProps = {
  kind: ScribbleKind;
  className?: string;
  /** Jalankan animasi "digambar" (stroke-dashoffset). Dimatikan otomatis saat prefers-reduced-motion. */
  animate?: boolean;
};

/** Coretan tangan lime dari design.md §2.4: mahkota, panah melengkung, garis bawah. */
export default function ScribbleSVG({ kind, className = "", animate = false }: ScribbleSVGProps) {
  const { viewBox, d } = PATHS[kind];
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      fill="none"
      className={`stroke-lime ${className}`}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={d}
        pathLength={1}
        className={animate ? "scribble-draw motion-reduce:[stroke-dashoffset:0]" : ""}
      />
    </svg>
  );
}
