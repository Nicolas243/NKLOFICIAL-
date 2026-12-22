import type { NextConfig } from "next";
import { withPostHogConfig } from "@posthog/nextjs-config";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vgogceknmqdqzzpztkrr.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/(.*)\\.webmanifest",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
      {
        source: "/api/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, max-age=0",
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/partner-logos/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/comparador",
        destination: "/comparar",
        statusCode: 301,
      },
      {
        source: "/musica",
        destination: "/musica/naipe_cordas",
        statusCode: 301,
      },
      {
        source: "/anuncie",
        destination: "/programas/anuncie",
        statusCode: 301,
      },
      {
        source: "/anuncie/contrato",
        destination: "/programas/anuncie/contrato",
        statusCode: 301,
      },
      {
        source: "/blog/renda-extra",
        destination: "/programas",
        statusCode: 301,
      },
      {
        source: "/comparador-de-cordas.html",
        destination: "/comparar",
        statusCode: 301,
      },
      {
        source: "/guia-de-cordas.html",
        destination: "/guia-de-cordas",
        statusCode: 301,
      },
      {
        source: "/index.html",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/en/index.html",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/es/index.html",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/fisica%20do%20som",
        destination: "/fisica-do-som",
        statusCode: 301,
      },
      {
        source: "/importa%C3%A7%C3%A3o",
        destination: "/importacao",
        statusCode: 301,
      },
      {
        source: "/sitemap",
        destination: "/sitemap.xml",
        statusCode: 301,
      },
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
        statusCode: 301,
      },
      {
        source: "/sitemap-index.xml",
        destination: "/sitemap.xml",
        statusCode: 301,
      },
      {
        source: "/sitemap-0.xml",
        destination: "/sitemap.xml",
        statusCode: 301,
      },
    ];
  },
};

const posthogPersonalApiKey =
  process.env.POSTHOG_API_KEY?.trim() || process.env.HOG_PERSONAL_API_KEY?.trim();

const exportedConfig: NextConfig = posthogPersonalApiKey
  ? withPostHogConfig(nextConfig, {
      personalApiKey: posthogPersonalApiKey,
      projectId: process.env.POSTHOG_PROJECT_ID?.trim() || "721463",
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com",
      sourcemaps: {
        enabled: true,
        releaseName: "portal-nkl",
        releaseVersion: process.env.VERCEL_GIT_COMMIT_SHA || "0.2.2",
        deleteAfterUpload: true,
      },
    })
  : nextConfig;

export default exportedConfig;
