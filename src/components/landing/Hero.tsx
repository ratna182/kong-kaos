import Image from "next/image";
import Button from "@/components/ui/Button";
import Sticker from "@/components/ui/Sticker";
import ScribbleSVG from "@/components/ui/ScribbleSVG";
import TornEdge from "@/components/ui/TornEdge";

export default function Hero() {
  return (
    <section className="relative flex min-h-[720px] flex-col overflow-hidden bg-ink-black md:min-h-[100dvh]">
      {/* Grain overlay (design.md §2.4) */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]">
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink-black/95 via-ink-black/60 to-transparent md:bg-gradient-to-r md:from-ink-black/95 md:via-ink-black/60 md:to-transparent"
      />

      <div className="relative z-10 grid flex-1 grid-cols-1 gap-8 px-5 pt-28 pb-16 md:px-12 lg:grid-cols-12 lg:items-center lg:px-16">
        {/* Teks: kolom 1-6 */}
        <div className="flex flex-col items-start lg:col-span-6">
          <h1 className="font-display uppercase leading-[0.9] text-white">
            <span
              className="anim-slide-up relative block text-[64px] md:text-[96px] lg:text-display-xl"
              style={{ animationDelay: "150ms" }}
            >
              WEAR
              <ScribbleSVG
                kind="crown"
                animate
                className="absolute -top-6 -right-8 h-10 w-10 rotate-12 md:h-14 md:w-14"
              />
            </span>
            <span
              className="anim-stamp relative -my-[0.05em] block -rotate-6 text-[64px] font-marker text-lime md:text-[86px] lg:text-[115px]"
              style={{ animationDelay: "350ms" }}
            >
              your
              <ScribbleSVG
                kind="arrow-curve"
                animate
                className="absolute top-full left-0 h-10 w-12 -rotate-12 md:h-14 md:w-16"
              />
            </span>
            <span
              className="anim-slide-up block text-[64px] md:text-[96px] lg:text-display-xl"
              style={{ animationDelay: "500ms" }}
            >
              IDEA.
            </span>
          </h1>

          <p className="anim-fade-in mt-6 max-w-[440px] font-body text-body-lg text-white/85" style={{ animationDelay: "850ms" }}>
            Ide kamu, dipakai di badan kamu. Pilih warna, atur posisi, lalu kirim ke admin.
          </p>

          <div className="anim-fade-in mt-6 flex w-full flex-col gap-4 sm:w-auto sm:flex-row" style={{ animationDelay: "850ms" }}>
            <Button as="a" href="#drop-your-design" variant="primary">
              Coba Desainmu →
            </Button>
            <Button as="a" href="#galeri" variant="outline">
              Lihat Galeri
            </Button>
          </div>

        </div>

        {/* Visual model: kolom 6-10 */}
        <div className="relative order-first h-[60vh] lg:order-none lg:col-span-4 lg:h-full">
          <Image
            src="/hero/hero.webp"
            alt="Model memakai kaos sablon kongkaos"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1023px) 100vw, 33vw"
            className="object-contain object-bottom"
          />
        </div>

        {/* Stiker: kolom 10-12 */}
        <div className="flex flex-row gap-3 overflow-x-auto lg:col-span-2 lg:flex-col lg:items-end lg:gap-4 lg:overflow-visible">
          <Sticker variant="paper" rotate={-3} animate animationDelay="900ms">
            PRINTED ON DEMAND
          </Sticker>
          <Sticker variant="dark" rotate={2} animate animationDelay="1000ms">
            NO MINIMUM ORDERS
          </Sticker>
          <Sticker variant="lime" rotate={-4} animate animationDelay="1100ms">
            DESIGN IT. WEAR IT.
          </Sticker>
        </div>
      </div>

      <TornEdge position="bottom" className="relative z-10" />
    </section>
  );
}
