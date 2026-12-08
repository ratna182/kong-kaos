import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/lib/db/client";
import { getAllSettings, type FaqContent, type MethodContent } from "@/lib/settings";
import { getActiveVariantsWithMockups } from "@/lib/db/queries/catalog";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import DropYourDesignTeaser from "@/components/landing/DropYourDesignTeaser";
import MethodSection from "@/components/landing/MethodSection";
import HowItWorks from "@/components/landing/HowItWorks";
import Gallery from "@/components/landing/Gallery";
import Faq from "@/components/landing/Faq";
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp";

// Baca live dari D1 (owner bisa ubah katalog/setting lewat F6 tanpa deploy ulang).
export const dynamic = "force-dynamic";

export default async function Home() {
  const { env } = getCloudflareContext();
  const db = getDb(env.DB);

  const [settings, variants] = await Promise.all([
    getAllSettings(db),
    getActiveVariantsWithMockups(db),
  ]);

  const methods: MethodContent[] = JSON.parse(settings.method_content);
  const faqItems: FaqContent[] = JSON.parse(settings.faq_content);

  return (
    <div id="top">
      <Navbar />
      <Hero />
      <DropYourDesignTeaser />
      <MethodSection methods={methods} />
      <HowItWorks />
      <Gallery variants={variants} />
      <Faq items={faqItems} />
      <FloatingWhatsApp waNumber={settings.wa_number} />
    </div>
  );
}
