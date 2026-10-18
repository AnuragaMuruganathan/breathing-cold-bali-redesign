import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL } from "@/content/site";
import "./globals.css";

// The logo typeface: thin, geometric, widely tracked — used site-wide.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"], // covers French accents; latin-ext only adds Central European glyphs
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BreathingCold — Breathwork, Ice Bath & Facilitator Training in Bali",
    template: "%s | BreathingCold",
  },
  description:
    "BreathingCold combines breathwork, ice bath and authentic connection. GPBA-certified facilitator trainings, retreats and online courses in Bali.",
  openGraph: { type: "website", siteName: "BreathingCold", images: ["/images/202606-landscape-1.webp"] },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#0a3d62",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ice focus:px-5 focus:py-3 focus:text-abyss">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
