import Image from "next/image";
import type { GalleryVariant } from "@/lib/db/queries/catalog";

/** FR-1.1: galeri hasil. Memakai mockup katalog aktif (belum ada foto hasil order asli). */
export default function Gallery({ variants }: { variants: GalleryVariant[] }) {
  return (
    <section id="galeri" className="bg-ink-charcoal px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-display-lg uppercase text-white">
          Contoh Kaos Kami
        </h2>
        <div className="relative mt-10 aspect-[16/10] overflow-hidden bg-paper md:aspect-[21/8]">
          <Image
            src="/galeri-kaos.webp"
            alt="Deretan kaos siap sablon dalam berbagai warna"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-center"
          />
        </div>
        {variants.length === 0 ? (
          <p className="mt-6 font-body text-body text-gray-400">
            Foto per model dan warna belum tersedia.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {variants.map((v) => (
              <div key={v.id}>
                <div className="relative aspect-[4/5] overflow-hidden bg-paper">
                  <Image
                    src={`/api/catalog/mockup/${v.mockupFrontR2Key}`}
                    alt={`${v.productName} warna ${v.colorName}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 font-body text-[11px] uppercase text-white">
                  {v.productName} · {v.colorName}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
