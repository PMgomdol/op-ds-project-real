import type { Metadata } from "next";
import { Providers } from "@/providers/Providers";
import "@/styles/reset.css";
import "@/styles/tokens.css";
import "@/styles/tokens-dark.css";
import "@/styles/tokens-duotone.css";
import "@/styles/typography.css";
import "@/styles/global.css";

/*
 * 로컬 폰트로 업그레이드하려면:
 * 1. https://github.com/orioncactus/pretendard/releases 에서
 *    PretendardVariable.woff2 다운로드
 * 2. src/assets/fonts/PretendardVariable.woff2 에 배치
 * 3. 아래 localFont 코드 주석 해제, CDN <link> 제거
 *
 * import localFont from "next/font/local";
 * const pretendard = localFont({
 *   src: "../assets/fonts/PretendardVariable.woff2",
 *   display: "swap",
 *   weight: "100 900",
 *   variable: "--font-pretendard",
 * });
 * // <html className={pretendard.variable}>
 */

export const metadata: Metadata = {
  title: "Openpath Design System",
  description: "OPENPATH + DUOTONE 브랜드 디자인 시스템",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard Variable — CDN (로컬 파일 없을 때 사용) */}
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
