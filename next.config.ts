import type { NextConfig } from "next";

const REDESIGN_HOLD_ROUTES = [
  "/about",
  "/divisions",
  "/gallery",
  "/projects",
  "/stargaze",
  "/team",
] as const;

const BRAND_REDIRECTS = [
  {
    source: "/whatsapp",
    destination: "https://whatsapp.com/channel/0029Vb6kdXf6xCSMP4yRg73c",
    permanent: false,
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    if (process.env.NODE_ENV !== "production") {
      return BRAND_REDIRECTS;
    }

    return [
      ...BRAND_REDIRECTS,
      ...REDESIGN_HOLD_ROUTES.flatMap((route) => [
        {
          source: route,
          destination: "/",
          permanent: false,
        },
        {
          source: `${route}/:path*`,
          destination: "/",
          permanent: false,
        },
      ]),
    ];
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
