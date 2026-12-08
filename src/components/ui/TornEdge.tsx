type TornEdgeProps = {
  position?: "top" | "bottom";
  color?: string;
  className?: string;
};

/** Tepi kertas sobek antar section (design.md §2.4, §4.8). */
export default function TornEdge({
  position = "bottom",
  color = "var(--color-paper)",
  className = "",
}: TornEdgeProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      className={`block h-10 w-full md:h-14 ${position === "top" ? "-scale-y-100" : ""} ${className}`}
    >
      <path
        d="M0,0 L0,30 L40,22 L85,38 L130,18 L175,34 L220,12 L265,30 L310,20 L355,36 L400,14 L445,32 L490,22 L535,38 L580,16 L625,30 L670,20 L715,36 L760,14 L805,32 L850,22 L895,38 L940,18 L985,34 L1030,12 L1075,30 L1120,20 L1165,36 L1200,22 L1200,0 Z"
        fill={color}
      />
    </svg>
  );
}
