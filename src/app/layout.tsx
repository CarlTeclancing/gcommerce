import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SpaSphere · Social Platform for Spa Owners",
    template: "%s · SpaSphere",
  },
  description:
    "Discover spa owners, explore visual galleries, and connect instantly via WhatsApp.",
  metadataBase: new URL("https://spasphere.vercel.app"),
  openGraph: {
    title: "SpaSphere",
    description:
      "Mobile-first social discovery platform for spa owners and beauty lovers.",
    url: "https://spasphere.vercel.app",
    siteName: "SpaSphere",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-slate-50 text-slate-900 antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1 pb-24 pt-2 md:pb-10">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
