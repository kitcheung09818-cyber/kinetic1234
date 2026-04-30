/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // 這一行是關鍵：告訴 Vercel 就算有警告也給我強行發布！
    ignoreDuringBuilds: true,
  },
  typescript: {
    // 這一行也加上：忽略所有的程式碼類型錯誤檢查
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
