import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 移除 standalone 输出模式，适配平台部署
  // output: "standalone",

  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,

  // 添加实验性功能支持
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client', 'prisma'],
  },
};

export default nextConfig;
