import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({
 subsets: ["latin"],
 variable: "--font-inter",
 display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
 subsets: ["latin"],
 weight: ["500", "600", "700", "800"],
 variable: "--font-plus-jakarta",
 display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
 subsets: ["latin"],
 weight: ["400", "500", "600"],
 variable: "--font-jetbrains-mono",
 display: "swap",
});

export const metadata: Metadata = {
 title: {
 default: "Skrionix AI, Natural Voice AI Agents | From ₹7/min",
 template: "%s | Skrionix AI",
 },
 description:
 "Build, test, and deploy ultra-low-latency AI voice agents just by prompting. Instant lead calling, bulk campaigns, and 24/7 inbound calls across 12+ Indian and global languages. Starter ₹7/min, Growth ₹9/min, Enterprise Custom.",
  metadataBase: new URL("https://app.skrionix.in"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
 "Skrionix AI",
 "AI voice agents India",
 "AI telecalling software",
 "inbound voice AI",
 "outbound AI caller",
 "multilingual voice AI",
 "Hinglish voice assistant",
 ],
};

export const viewport = {
  themeColor: "#06242C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
 return (
 <html
 lang="en"
 className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
 >
 <body className="min-h-screen bg-white text-[#06242C] antialiased selection:bg-[#00E5DF]/30 selection:text-[#06242C]">
 {children}
 </body>
 </html>
 );
}
