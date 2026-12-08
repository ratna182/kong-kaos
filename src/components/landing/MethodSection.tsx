import type { MethodContent } from "@/lib/settings";

/** FR-1.2: penjelasan DTF/DTG/Polyflex. Nama metode fix, deskripsi dari owner (setting). */
export default function MethodSection({ methods }: { methods: MethodContent[] }) {
  return (
    <section id="metode" className="bg-ink-black px-5 py-20 md:px-12 md:py-28">
      <h2 className="text-center font-display text-display-lg uppercase text-white">
        Pilih Metode Cetak
      </h2>
      <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
        {methods.map((method) => (
          <div key={method.key} className="border border-gray-700 p-6">
            <h3 className="font-sticker text-display-md uppercase text-lime">{method.title}</h3>
            <p className="mt-3 font-body text-body text-gray-400">
              {method.description || "Deskripsi metode ini belum diisi admin."}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
