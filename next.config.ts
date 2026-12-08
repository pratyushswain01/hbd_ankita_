import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Ship the private photos with the photo route (they are NOT in /public).
  outputFileTracingIncludes: { "/api/photo/[name]": ["./private/photos/**/*"] },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
    ] }];
  },
};
export default config;
