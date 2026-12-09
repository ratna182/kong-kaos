const STEPS = [
  { n: "01", title: "Upload Desainmu", desc: "PNG atau JPG, langsung diproses di browser kamu." },
  { n: "02", title: "Atur Model & Warna", desc: "Pilih model, warna, sisi depan/belakang, dan posisi." },
  { n: "03", title: "Lanjut ke WhatsApp", desc: "Satu klik, desain dan pilihanmu langsung terkirim ke admin." },
  { n: "04", title: "Nego & Produksi", desc: "Admin bantu tentukan harga, metode, dan jadwal cetak." },
];

/** FR-1.1: alur pemesanan via WhatsApp (3-4 langkah). Isi sudah fix di prd.md, bukan [OQ]. */
export default function HowItWorks() {
  return (
    <section className="bg-paper px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-display-lg uppercase text-ink-black">
          Cara Pesan
        </h2>
        <ol className="mt-12 grid gap-8 border-t-2 border-ink-black pt-6 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          {STEPS.map((step) => (
            <li key={step.n}>
              <span className="font-marker text-2xl text-lime">{step.n}</span>
              <h3 className="mt-2 font-sticker text-display-md uppercase text-ink-black">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[32ch] font-body text-body text-gray-700">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
