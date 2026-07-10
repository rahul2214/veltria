import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veltria — Verified Data and Interfaces That Earn Trust",
  description:
    "Veltria helps mid-market teams find the right companies, understand their markets, and build dashboards, websites, and digital products that make complex work clear.",
  openGraph: {
    title: "Veltria — Verified Data and Interfaces That Earn Trust",
    description:
      "Veltria helps mid-market teams find the right companies, understand their markets, and build dashboards, websites, and digital products that make complex work clear.",
    type: "website",
    url: "https://veltria.in",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-brand-bg text-slate-900 selection:bg-brand-blue/10 selection:text-brand-blue" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
