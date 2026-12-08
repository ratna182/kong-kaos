import type { ComponentPropsWithoutRef, ElementType } from "react";

const VARIANT_CLASS = {
  primary:
    "bg-lime text-ink-black hover:bg-lime-dark shadow-hard hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
  dark: "bg-ink-black text-white hover:bg-ink-charcoal",
  outline: "border border-[1.5px] border-white text-white hover:bg-white/10",
} as const;

type Variant = keyof typeof VARIANT_CLASS;

type ButtonProps<T extends ElementType> = {
  as?: T;
  variant?: Variant;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

export default function Button<T extends ElementType = "button">({
  as,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps<T>) {
  const Component = as ?? "button";
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-[2px] px-8 py-[18px] font-body text-label font-bold uppercase tracking-[0.08em] transition-colors ${VARIANT_CLASS[variant]} ${className}`}
      {...props}
    />
  );
}
