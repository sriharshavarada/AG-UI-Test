import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // serverExternalPackages: ["@copilotkit/runtime"], // Not compatible with static export
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/AG-UI-Test", // Repo name
};

export default nextConfig;
