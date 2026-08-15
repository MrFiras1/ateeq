import type { Metadata, Viewport } from "next";
import { Geist, Noto_Sans_Arabic } from "next/font/google";
import { MobileBottomNav, SiteFooter, SiteHeader } from "@/components/site-shell";
import { StoreProvider } from "@/components/store-provider";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const notoArabic = Noto_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"] });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://ateeq-tech-play-store.norpek24.chatgpt.site",
  ),
  title: {
    default: "Ateeq Tech & Play | Mobiles, Electronics & Toys",
    template: "%s | Ateeq Tech & Play",
  },
  description: "A mobile-first local store for genuine mobiles, electronics and kids’ toys, with clear delivery, warranty and age guidance.",
  keywords: ["mobiles Saudi Arabia", "electronics Riyadh", "kids toys Riyadh", "Ateeq Tech & Play"],
  openGraph: {
    title: "Ateeq Tech & Play",
    description: "Everything your family is excited about—tech, toys and local care.",
    type: "website",
    locale: "en_SA",
    alternateLocale: "ar_SA",
    images: [
      {
        url: "/og.jpg",
        width: 1731,
        height: 909,
        alt: "Ateeq Tech & Play product collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ateeq Tech & Play",
    description: "Tech for life. Play for joy.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#075bb8", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${geist.variable} ${notoArabic.variable}`}>
        <StoreProvider>
          <SiteHeader />
          <div className="site-content">{children}</div>
          <SiteFooter />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
