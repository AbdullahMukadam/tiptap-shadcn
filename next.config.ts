import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Every page is static, so the site is plain files in out/, served by
  // Cloudflare (see wrangler.jsonc). The registry is out/r/*.json.
  output: "export",
}

export default nextConfig
