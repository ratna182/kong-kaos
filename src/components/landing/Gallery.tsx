import Image from "next/image";
import type { GalleryVariant } from "@/lib/db/queries/catalog";

/** FR-1.1: galeri hasil. Memakai mockup katalog aktif (belum ada foto hasil order asli). */
export default function Gallery({ variants }: { variants: GalleryVariant[] }) {
  return (
    <section id="galeri" className="bg-ink-charcoal px-5 py-20 md:px-12 md:py-28">
      <h2 className="text-center font-display text-display-lg uppercase text-white">
        Contoh Kaos Kami
      </h2>
      {variants.length === 0 ? (
        <p className="mt-6 text-center font-body text-body text-gray-400">
          Belum ada model/warna aktif. Tambahkan lewat Pengaturan Katalog.
        </p>
      ) : (
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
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
              <p className="mt-2 text-center font-body text-[11px] uppercase text-white">
                {v.productName} · {v.colorName}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
