import type { Metadata, Viewport } from "next";
import { Geist, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { StoreProvider } from "@/lib/store";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Thai copy needs Thai glyphs, which Geist does not carry. This is a script
 * fallback inside the same single typeface decision, not a second display font.
 */
const thai = Noto_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "มงคล(ไม่)จำกัด",
  metadataBase: new URL("https://mongkol-unlimited.example"),
  title: "มงคล(ไม่)จำกัด | บริการสายมู ของมงคล และผู้ช่วย AI ในที่เดียว",
  description:
    "แพลตฟอร์มนัดหมายหมอดู ฝากแก้บน จัดพิธี เลือกซื้อของมงคล และปรึกษาผู้ช่วย AI พร้อมราคาและสถานะที่ชัดเจนตั้งแต่ต้น",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "มงคล(ไม่)จำกัด",
    statusBarStyle: "black-translucent",
  },
  keywords: [
    "ดูดวง",
    "หมอดูออนไลน์",
    "แก้บน",
    "จัดพิธี",
    "ของมงคล",
    "มงคลไม่จำกัด",
  ],
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "มงคล(ไม่)จำกัด",
    title: "มงคล(ไม่)จำกัด | บริการสายมู ของมงคล และผู้ช่วย AI",
    description:
      "นัดหมอดู ฝากแก้บน จัดพิธี และเลือกของมงคล พร้อมสถานะการทำงานและหลักฐานหน้างาน",
    images: ["/og.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "มงคล(ไม่)จำกัด",
    description: "บริการสายมู ของมงคล และผู้ช่วย AI ในที่เดียว",
    images: ["/og.svg"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#131209",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${geist.variable} ${thai.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-night text-ink">
        <a
          href="#main"
          className="button-sm sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-3 focus:py-2 focus:text-night"
        >
          ข้ามไปยังเนื้อหาหลัก
        </a>
        <StoreProvider>
          <AppShell>{children}</AppShell>
        </StoreProvider>
      </body>
    </html>
  );
}
