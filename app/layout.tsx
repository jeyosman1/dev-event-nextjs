import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRaysWrapper from  "@/components/LightRaysWrapper";
import Navbar from "@/components/Navbar";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted_grotesk",
  subsets: ["latin"],
});

const martianmono = Martian_Mono({
  variable: "--font-martian_mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEvent",
  description: "The Hub for Every Dev Event You Mustn't Miss",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${schibstedGrotesk.variable} ${martianmono.variable} antialiased
        bg-zinc-900 min-h-screen relative`}
      >
        <Navbar />
        {/* Rays behind everything */}
        <LightRaysWrapper />

        {/* Content above rays */}
        <main className="relative ">
          {children}
        </main>
      </body>
    </html>
  );
}
