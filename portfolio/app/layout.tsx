import type { Metadata } from "next";
import { Inter, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Proparna Times | Proparna Das — Full Stack Engineer",
  description:
    "The Proparna Times — Official portfolio of Proparna Das. Full Stack Engineer & CTO with 8+ years building AI-integrated web systems across React, Next.js, Node.js, Laravel, Flutter and AWS.",
  keywords:
    "Proparna Das, Full Stack Engineer, React, Next.js, Node.js, Laravel, Flutter, AWS, CTO, AI Integration, Web Developer India",
  authors: [{ name: "Proparna Das" }],
  creator: "Proparna Das",
  openGraph: {
    title: "The Proparna Times | Proparna Das",
    description:
      "Full Stack Engineer & CTO — Building AI-Integrated Web Systems",
    url: "https://proparnadas.vercel.app",
    siteName: "The Proparna Times",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Proparna Times | Proparna Das",
    description:
      "Full Stack Engineer & CTO — Building AI-Integrated Web Systems",
    creator: "@iamproparnadas",
  },
};

import Preloader from "@/components/Preloader";
import Footer from "@/components/Footer";
import { Suspense } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${geistMono.variable} ${playfair.variable} antialiased flex flex-col min-h-screen`}
      >
        {/* <Suspense fallback={null}> */}
        {children}
        {/* <Preloader /> */}
        <div className="flex-grow"></div>
        <Footer />
        {/* </Suspense> */}
      </body>
    </html>
  );
}
