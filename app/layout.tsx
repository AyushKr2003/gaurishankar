import type { Metadata } from "next";
import { Geist_Mono, Playfair_Display } from "next/font/google";
import { BelpatraRain } from "@/components/effects/BelpatraRain";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shri GauriShankar Temple",
  description:
    "Official website of Shri GauriShankar Temple for darshan, aarti, seva, gallery, and temple updates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <BelpatraRain />
      </body>
    </html>
  );
}
