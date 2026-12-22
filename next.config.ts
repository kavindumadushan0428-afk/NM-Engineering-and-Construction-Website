import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.VERCEL_ENV === "production" &&
  !process.env.NEXT_PUBLIC_SITE_URL
    ? {
        env: {
          NEXT_PUBLIC_SITE_URL:
            "https://nm-engineering-and-construction-web.vercel.app",
        },
      }
    : {}),
  poweredByHeader: false,
  devIndicators: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      {
        source: "/services/house-plans",
        destination: "/services/architectural-design",
        permanent: true,
      },
      {
        source: "/services/boq-estimation",
        destination: "/services/quantity-surveying",
        permanent: true,
      },
      {
        source: "/services/design-build",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/renovation",
        destination: "/services/engineering-consultancy",
        permanent: true,
      },
      {
        source: "/services/3d-visualization",
        destination: "/projects",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Content-Security-Policy",
            value:
              "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
