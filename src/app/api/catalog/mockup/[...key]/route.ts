import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Menyajikan foto mockup katalog (public) dari R2. Dibatasi ke prefix
 * "mockups/" saja — jangan dipakai untuk file desain klien / mockup inquiry,
 * yang harus tetap di belakang token (prd.md FR-3.5, edge case "Privasi").
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ key: string[] }> },
) {
  const { key } = await params;
  const objectKey = key.join("/");

  if (!objectKey.startsWith("mockups/")) {
    return new Response("Forbidden", { status: 403 });
  }

  const { env } = getCloudflareContext();
  const object = await env.FILES.get(objectKey);
  if (!object) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(object.body, {
    headers: {
      "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
