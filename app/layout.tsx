import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { PropsWithChildren } from "react";
import "./globals.css";

const lostVietnam = localFont({
  src: "../public/fonts/LostVietnam-Regular.woff2",
  variable: "--font-lost-vietnam",
});

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vietnam Snap by Sony",
  description: '"Vietnam Snap By Sony" Photo Contest — Triển lãm nhiếp ảnh',
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${lostVietnam.variable} dark`}
    >
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
