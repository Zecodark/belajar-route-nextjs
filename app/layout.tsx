import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wisdom Wahyu Aji | Portfolio",
  description: "Mahasiswa Teknik Informatika Polines yang minat di bidang Network",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-zinc-950">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-white font-sans min-h-screen`}
      >
        <Navbar />
        {children}
        <footer className="text-center py-6 text-slate-500 text-sm border-t border-white/10">
          &copy; {new Date().getFullYear()} Wisdom Wahyu Aji &mdash; Teknik Informatika Polines
        </footer>
      </body>
    </html>
  );
}
