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
      <h2 className="text-center font-display text-display-lg uppercase text-ink-black">
        Cara Pesan
      </h2>
      <div className="mx-auto mt-10 grid max-w-5xl gap-8 sm:grid-cols-2 md:grid-cols-4">
        {STEPS.map((step) => (
          <div key={step.n}>
            <span className="font-marker text-3xl text-lime">{step.n}</span>
            <h3 className="mt-2 font-sticker text-display-md uppercase text-ink-black">{step.title}</h3>
            <p className="mt-2 font-body text-body text-gray-700">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
