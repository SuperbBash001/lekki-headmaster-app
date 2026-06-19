import './globals.css';
import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from 'next';
import Navbar from './components/Navbar'; 
import Footer from './components/Footer'; 
import Script from "next/script";
export const metadata: Metadata = {
  title: {
    default: "LitAce: The Ultimate JAMB 2026 Guide for The Lekki Headmaster", // 61 chars - Perfect!
    template: "%s | LitAce Academy"
  },
  description: "Download the complete JAMB 2026 Master Kit for The Lekki Headmaster. Includes Chapter 1-20 summaries, 120+ likely UTME questions, and CBT practice for a 300+ score.", // 161 chars - Perfect!
  keywords: ["Lekki Headmaster summary", "JAMB 2026 novel", "The Lekki Headmaster likely questions", "JAMB Use of English 2026", "LitAce JAMB", "Lekki Headmaster PDF download"],
  authors: [{ name: "LitAce Academy" }],
  openGraph: {
    title: "Score 100/100 in The Lekki Headmaster - LitAce",
    description: "The #1 student-rated guide for the 2026 JAMB novel. Summaries, Questions, and CBT.",
    type: "website",
    locale: "en_NG",
    images: [
      {
        url: "/og-image.jpg", // We can design this later
        width: 1200,
        height: 630,
      },
    ],
  },
  robots: "index, follow", 
  // 👇 ADDED THIS LINE BELOW
  verification: {
    google: "b48P91SVJxtagPPlKKnqO1a2ZUlKztftQ4iNwk5t8pI", 
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* 2. Add the AdSense script here */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6891568443206443"
     crossorigin="anonymous"></script>
      </head>
      <body className="antialiased selection:bg-[#6C63FF] selection:text-white bg-[#F8F9FF]">
        <Navbar />
        <div className="pt-24 min-h-screen"> 
          {children}
        </div>
        <Footer />
        <GoogleAnalytics gaId="G-MFG7E59H12" />
        <Analytics/>
      </body>
    </html>
  );
}
