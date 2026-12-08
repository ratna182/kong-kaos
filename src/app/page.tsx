export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-ink-black p-8 text-center">
      <h1 className="font-display text-display-lg uppercase text-white">
        Kong<span className="font-marker text-lime">Kaos</span>
      </h1>
      <p className="max-w-sm font-body text-body text-gray-400">
        Fase 0 selesai: setup project, token design, dan skema data siap.
        Landing page lengkap (F1) menyusul di Fase 1.
      </p>
    </main>
  );
}
