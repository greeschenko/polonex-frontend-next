/** @type {import('next').NextConfig} */
const nextConfig = {
  // MUI v4 uses JSS; StrictMode double-rendering can produce noisy warnings
  // and occasional style flicker. Keep it off until MUI v7 migration.
  reactStrictMode: false,
  // Standalone output for a small Docker runtime image.
  output: "standalone",
  poweredByHeader: false,
  // Legacy JS (copied from the webpack SPA) is not TypeScript-clean yet.
  // We keep type checking for NEW code via `npm run typecheck` and do not
  // block the Next build on legacy files during the migration.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  webpack(config) {
    // Legacy components import SVG icons as React components (84 imports).
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};

module.exports = nextConfig;
