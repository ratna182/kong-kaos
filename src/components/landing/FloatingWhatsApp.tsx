/** Tombol WA mengambang (FR-1.1). Disembunyikan kalau wa_number belum diisi owner [OQ #4]. */
export default function FloatingWhatsApp({ waNumber }: { waNumber: string }) {
  if (!waNumber) return null;

  return (
    <a
      href={`https://wa.me/${waNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp admin kongkaos"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink-black shadow-hard hover:bg-lime-dark"
    >
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="currentColor">
        <path d="M14 2C7.4 2 2 7.4 2 14c0 2.3.6 4.4 1.8 6.3L2 26l5.9-1.7C9.7 25.4 11.8 26 14 26c6.6 0 12-5.4 12-12S20.6 2 14 2zm6.1 16.9c-.3.7-1.5 1.4-2.1 1.5-.5.1-1.2.2-3.5-.8-2.9-1.2-4.8-4.1-5-4.3-.1-.2-1.1-1.5-1.1-2.9 0-1.4.7-2 1-2.3.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5.2.5.7 1.7.7 1.8.1.1.1.3 0 .4-.3.6-.6.9-.9 1.3-.1.2-.3.3-.1.6.5.9 1.3 1.8 2.1 2.4.9.7 1.3.8 1.6.9.3.1.4 0 .6-.2.3-.3.6-.9.9-1.2.2-.3.4-.3.7-.2.3.1 1.8.9 2.1 1 .3.2.5.2.6.4.1.2.1.8-.2 1.4z" />
      </svg>
    </a>
  );
}
