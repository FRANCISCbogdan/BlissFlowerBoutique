import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

/*
 * Paginile numite page.dev.tsx există doar cu `npm run dev`. La build, extensia nu este
 * recunoscută, deci ruta nu există: 404, fără niciun rând din codul ei. Vezi /admin/stoc.
 */
export default function config(phase: string): NextConfig {
  const pageExtensions = ["tsx", "ts"];
  if (phase === PHASE_DEVELOPMENT_SERVER) pageExtensions.unshift("dev.tsx");
  return { ...nextConfig, pageExtensions };
}
