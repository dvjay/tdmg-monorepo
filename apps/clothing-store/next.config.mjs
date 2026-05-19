/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@tdmg/ui', '@tdmg/shadcn', '@tdmg/util', '@tdmg/fonts'],
};

export default nextConfig;
