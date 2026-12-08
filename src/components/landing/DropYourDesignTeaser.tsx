import ScribbleSVG from "@/components/ui/ScribbleSVG";

/**
 * Placeholder F2. Tool interaktif (upload, ganti warna, drag/resize, unduh
 * mockup) dibangun di Fase 2 — section ini baru menyediakan anchor
 * #drop-your-design + heading sesuai design.md §5.1 supaya CTA Hero valid.
 */
export default function DropYourDesignTeaser() {
  return (
    <section id="drop-your-design" className="bg-paper px-5 py-20 text-center md:px-12 md:py-28">
      <h2 className="font-display text-display-lg uppercase text-ink-black">
        DROP{" "}
        <span className="relative inline-block -rotate-6 font-marker text-lime">
          your
          <ScribbleSVG kind="underline" className="absolute -bottom-2 left-0 w-full" />
        </span>{" "}
        DESIGN
      </h2>
      <p className="mx-auto mt-4 max-w-md font-body text-body text-gray-700">
        Upload desainmu, pilih warna kaos, lihat hasilnya langsung. Fitur ini sedang
        dibangun (Fase 2) — menyusul di update berikutnya.
      </p>
    </section>
  );
}
