import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://pinkmap.pages.dev"
  ),
  title: "Kompass — Melbourne's Korean Business Map",
  description:
    "Melbourne's Korean businesses worth visiting, all in one place. A curated, map-based guide to Korean businesses in Melbourne.",
  openGraph: {
    title: "Kompass — Melbourne's Korean Business Map",
    description: "Melbourne's Korean businesses worth visiting, all in one place.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e8744a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${notoSansKr.variable} font-sans antialiased`}>
        <div className="app-shell flex min-h-[100dvh] flex-col">
          <main className="flex min-h-0 flex-1 flex-col pb-16">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
