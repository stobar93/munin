import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Paquetes del monorepo y Tamagui se compilan con la app.
  transpilePackages: ["@munin/core", "@munin/ui", "tamagui", "@tamagui/config"],
  turbopack: {
    resolveAlias: {
      "react-native": "react-native-web",
    },
  },
};

export default nextConfig;
