import type { NextConfig } from "next";
import { legacySolutionRedirects, routes } from "./lib/routes";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...legacySolutionRedirects(),
      {
        source: "/solutions/ev-charging",
        destination: routes.solution("electric-mobility", "home-ev-charging"),
        permanent: true,
      },
      {
        source: "/solutions",
        destination: "/what-we-do",
        permanent: true,
      },
      {
        source: "/solutions/:slug*",
        destination: "/what-we-do",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
