import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Lexora | AI Legal Assistant",
  description: "Your secure, AI-powered legal insight platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className={`min-h-full flex font-sans bg-beige-50 text-stone-900 overflow-hidden`}>
        <Sidebar />
        <div className="flex-1 flex overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
