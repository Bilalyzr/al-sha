import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BUSINESS, SITE_URL } from "@/config/business";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} | Master Electrician in Salem – ${BUSINESS.address.postalCode}`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: `Direct master electrical specialist in Salem (${BUSINESS.address.postalCode}). House wiring, MCB/RCCB DB upgrades, inverter & EV charger installation, and urgent fault repair by ${BUSINESS.owner}. Call ${BUSINESS.phoneDisplay}.`,
  keywords: [
    "electrician in Salem",
    "Al-Sha Electric Work",
    "Suramangalam electrician 636005",
    "DB panel upgrade Salem",
    "EV charger installation Salem",
    "house wiring Salem",
    "emergency electrician Salem",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | Master Electrician in Salem – ${BUSINESS.address.postalCode}`,
    description: `House wiring, DB upgrades, EV charger points & urgent electrical fault repair across Salem by ${BUSINESS.owner}.`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F3EF] text-[#0B1320] selection:bg-[#F2B705] selection:text-[#07111E]">
        <UtilityBar />
        <Navbar />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <Footer />
        <StickyMobileBar />
      </body>
    </html>
  );
}
