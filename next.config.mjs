/** @type {import('next').NextConfig} */
const nextConfig = {
  // Os testes usam .next-qa para não conflitar com um `next dev` aberto.
  distDir: process.env.NEXT_DIST_DIR || ".next",

  agentRules: false,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
