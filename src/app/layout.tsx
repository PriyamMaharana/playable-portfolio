import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { GridBackground } from "@/components/effects/GridBackground";
import { MouseGlow } from "@/components/effects/MouseGlow";
import { FloatingParticles } from "@/components/effects/FloatingParticles";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Priyam Maharana | Software Engineer",
  description: "Interactive Engineering Portfolio of Priyam Maharana. Building scalable backend systems, automation platforms, and document intelligence software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <GridBackground />
        <MouseGlow />
        <FloatingParticles />
        <Sidebar />
        <Navbar />
        {/* Cinematic Film Grain Noise */}
        <div 
          className="fixed inset-0 z-50 pointer-events-none opacity-[0.025] mix-blend-overlay"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
        />
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
