import Image from "next/image";
import Button from "@/components/ui/Button";
import Sticker from "@/components/ui/Sticker";
import ScribbleSVG from "@/components/ui/ScribbleSVG";
import TornEdge from "@/components/ui/TornEdge";

const FEATURES = [
  { icon: IconShirt, label: "KUALITAS SABLON" },
  { icon: IconPrinter, label: "DICETAK SESUAI PESANAN" },
  { icon: IconBox, label: "SATUAN ATAU PARTAI" },
  { icon: IconChat, label: "LANGSUNG KE WHATSAPP" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[720px] flex-col overflow-hidden bg-ink-black md:min-h-screen">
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
            Custom. Dicetak sesuai pesanan. Dibuat untukmu, bukan untuk massal.
          </p>

          <div className="anim-fade-in mt-6 flex w-full flex-col gap-4 sm:w-auto sm:flex-row" style={{ animationDelay: "850ms" }}>
            <Button as="a" href="#drop-your-design" variant="primary">
              Coba Desainmu →
            </Button>
            <Button as="a" href="#galeri" variant="outline">
              Lihat Galeri
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-10 sm:grid-cols-4">
            {FEATURES.map(({ icon: Icon, label }, i) => (
              <div
                key={label}
                className="anim-fade-in flex flex-col items-start gap-2"
                style={{ animationDelay: `${1100 + i * 80}ms` }}
              >
                <Icon />
                <span className="font-body text-[11px] font-semibold uppercase text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual model: kolom 6-10 */}
        <div className="relative order-first h-[60vh] lg:order-none lg:col-span-4 lg:h-full">
          <Image
            src="/hero/model-placeholder.svg"
            alt="Model memakai kaos custom kongkaos"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1023px) 100vw, 33vw"
            className="object-cover object-bottom"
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

function IconShirt() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M9 3 L4 7 L7 11 L9 9.5 V25 H19 V9.5 L21 11 L24 7 L19 3 Q14 6 9 3 Z" strokeLinejoin="round" />
    </svg>
  );
}
function IconPrinter() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.5">
      <rect x="6" y="10" width="16" height="10" strokeLinejoin="round" />
      <path d="M8 10 V4 H20 V10" strokeLinejoin="round" />
      <path d="M8 20 V24 H20 V20" strokeLinejoin="round" />
    </svg>
  );
}
function IconBox() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M4 9 L14 4 L24 9 L14 14 Z" strokeLinejoin="round" />
      <path d="M4 9 V20 L14 25 V14" strokeLinejoin="round" />
      <path d="M24 9 V20 L14 25" strokeLinejoin="round" />
    </svg>
  );
}
function IconChat() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M4 6 H24 V18 H12 L7 23 V18 H4 Z" strokeLinejoin="round" />
    </svg>
  );
}
