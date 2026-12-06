import type { NextConfig } from "next";

/**
 * Export statique (GitHub Pages). NEXT_PUBLIC_BASE_PATH vaut « /voyageaubudget »
 * en production sur GitHub Pages et reste vide en local.
 */
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
};

export default nextConfig;
