import type { MethodContent } from "@/lib/settings";

/** FR-1.2: penjelasan DTF/DTG/Polyflex. Nama metode fix, deskripsi dari owner (setting). */
export default function MethodSection({ methods }: { methods: MethodContent[] }) {
  const belumAdaIsi = methods.every((method) => method.description.trim() === "");

  return (
    <section id="metode" className="bg-ink-black px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-display-lg uppercase text-white">
          Pilih Metode Cetak
        </h2>
        {belumAdaIsi && (
          <p className="mt-3 font-body text-body text-gray-400">
            Detail tiap metode diisi admin lewat Pengaturan Katalog.
          </p>
        )}
        <ol className="mt-10 border-t border-white/15">
          {methods.map((method, i) => (
            <li
              key={method.key}
              className="grid gap-2 border-b border-white/15 py-6 md:grid-cols-[3rem_1fr] md:gap-6"
            >
              <span className="font-marker text-3xl text-lime">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-sticker text-display-md uppercase text-white">
                  {method.title}
                </h3>
                {method.description.trim() !== "" && (
                  <p className="mt-2 max-w-2xl font-body text-body text-gray-400">
                    {method.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
