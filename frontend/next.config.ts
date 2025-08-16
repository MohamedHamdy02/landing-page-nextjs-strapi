import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["formik", "yup", "lucide-react", "swiper"],
    webVitalsAttribution: ["CLS", "LCP", "FCP", "FID", "TTFB", "INP"],
    scrollRestoration: true,
    reactCompiler: true,
    optimizeServerReact: true,
  },
  images: {
    contentDispositionType: "attachment",
    dangerouslyAllowSVG: true,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512, 768],
    formats: ["image/avif", "image/webp"],
    loader: "default",
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
    ],
  },
  logging: { fetches: { fullUrl: true, hmrRefreshes: true } },
};

export default nextConfig;
