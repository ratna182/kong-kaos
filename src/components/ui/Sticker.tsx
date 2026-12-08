import type { CSSProperties, ReactNode } from "react";

const VARIANT_CLASS = {
  paper: "bg-paper text-ink-black",
  dark: "bg-ink-black text-white border border-white/30",
  lime: "bg-lime text-ink-black",
} as const;

type StickerProps = {
  variant?: keyof typeof VARIANT_CLASS;
  rotate?: number;
  /** Animasi "ditempel" (scale 1.2 -> 1) saat Hero on-load. */
  animate?: boolean;
  animationDelay?: string;
  className?: string;
  children: ReactNode;
};

export default function Sticker({
  variant = "paper",
  rotate = 0,
  animate = false,
  animationDelay,
  className = "",
  children,
}: StickerProps) {
  const style: CSSProperties & Record<string, string> = { "--pop-rotate": `${rotate}deg` };
  if (animate) {
    style.animationDelay = animationDelay;
  } else {
    style.transform = `rotate(${rotate}deg)`;
  }
  return (
    <div
      className={`inline-block px-[18px] py-[14px] font-sticker text-display-md uppercase shadow-hard ${VARIANT_CLASS[variant]} ${animate ? "anim-pop" : ""} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
