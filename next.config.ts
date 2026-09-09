import type { NextConfig } from "next";
import pkg from "./package.json";

const nextConfig: NextConfig = {
  env: {
    // Versienummer voor de sidebar-footer; komt uit package.json.
    NEXT_PUBLIC_APP_VERSION: pkg.version,
  },
};

export default nextConfig;
