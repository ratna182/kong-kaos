// Jembatan antara binding wrangler (Env, worker-configuration.d.ts) dan
// CloudflareEnv yang dipakai getCloudflareContext() dari @opennextjs/cloudflare.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- declaration merging, bukan interface kosong biasa
  interface CloudflareEnv extends Env {}
}

export {};
