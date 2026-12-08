"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "#metode", label: "METODE" },
  { href: "#galeri", label: "GALERI" },
  { href: "#faq", label: "FAQ" },
];

/** Navbar (design.md §3) — transparan di atas Hero, konten disesuaikan ke scope kongkaos. */
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-16 items-center justify-between px-5 md:h-[88px] md:px-12 lg:px-16">
      <a href="#top" className="flex items-baseline gap-2">
        <span className="font-display text-xl uppercase text-white md:text-2xl">KongKaos</span>
        <span className="hidden font-sticker text-[11px] uppercase tracking-[0.08em] text-gray-400 sm:inline">
          Sablon Bandung
        </span>
      </a>

      <nav className="hidden items-center gap-8 md:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-body text-label uppercase tracking-[0.08em] text-white decoration-lime decoration-2 underline-offset-4 hover:underline"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="hidden md:block">
        <Button as="a" href="#drop-your-design" variant="outline" className="!px-5 !py-2.5">
          Diskusikan Desain
        </Button>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Tutup menu" : "Buka menu"}
        className="relative z-30 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
      >
        <span className={`h-0.5 w-6 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
        <span className={`h-0.5 w-6 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>

      {open && (
        <div className="fixed inset-0 z-20 flex flex-col items-start justify-center gap-8 bg-ink-black px-8 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-display-lg uppercase text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#drop-your-design"
            onClick={() => setOpen(false)}
            className="font-display text-display-lg uppercase text-lime"
          >
            Drop Your Design
          </a>
        </div>
      )}
    </header>
  );
}
