import type { FaqContent } from "@/lib/settings";

export default function Faq({ items }: { items: FaqContent[] }) {
  return (
    <section id="faq" className="bg-paper px-5 py-20 md:px-12 md:py-28">
      <h2 className="text-center font-display text-display-lg uppercase text-ink-black">FAQ</h2>
      <div className="mx-auto mt-10 max-w-2xl">
        {items.length === 0 ? (
          <p className="text-center font-body text-body text-gray-700">
            FAQ belum diisi admin.
          </p>
        ) : (
          <dl className="divide-y divide-gray-700/20">
            {items.map((item) => (
              <div key={item.question} className="py-4">
                <dt className="font-sticker uppercase text-ink-black">{item.question}</dt>
                <dd className="mt-1 font-body text-body text-gray-700">{item.answer}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
