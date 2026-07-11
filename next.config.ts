import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 정적 웹사이트(로그인 없음) 요구사항에 맞춰 정적 export.
  // Cloudflare Pages 등에 그대로 배포할 수 있습니다.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
