import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sanjiv Raaj | Portfolio",
  description: "Flutter Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="relative min-h-screen font-sans antialiased text-white overflow-x-hidden">

        {/* 🎬 VIDEO BACKGROUND */}
        <div className="fixed inset-0 -z-50 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            className="w-full h-full object-cover"
          >
            <source src="/bg-video.mp4" type="video/mp4" />
          </video>
        </div>

        {/* 🌫 LIGHT OVERLAY (ONLY FOR READABILITY) */}
        <div className="fixed inset-0 -z-40 bg-black/30" />

        {/* 🌗 TOP GRADIENT (for navbar visibility only) */}
        <div className="fixed inset-0 -z-30 
          bg-gradient-to-b from-black/40 via-transparent to-transparent"
        />

        {/* 📦 CONTENT */}
        <main className="relative z-10">
          {children}
        </main>

      </body>
    </html>
  );
}