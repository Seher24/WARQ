import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Noto_Nastaliq_Urdu, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const notoNastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-noto-nastaliq",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "WARQ — Yousuf Ahmed Bukhari",
  description:
    "A literary collection of poetry, novels, and songs by Yousuf Ahmed Bukhari. Read in Urdu, Roman Urdu, and English.",
  icons: {
    icon: "/warq-logo.png",
    apple: "/warq-logo.png",
    shortcut: "/warq-logo.png",
  },
  openGraph: {
    images: ["/warq-logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${notoNastaliq.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
