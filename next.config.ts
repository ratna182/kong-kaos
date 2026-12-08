import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Jangan biarkan `next dev`/`next build` menulis ke AGENTS.md kita —
  // file itu sudah dipakai sebagai instruksi project (lihat AGENTS.md).
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  // Mockup placeholder (seed-assets/, public/hero/) masih SVG buatan kita
  // sendiri — bukan konten pihak ketiga/upload klien — jadi aman diizinkan.
  // Lepas kalau foto asli (JPG/PNG) sudah menggantikan semua placeholder.
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
