import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg", "better-sqlite3", "mysql2"],
};

export default nextConfig;
