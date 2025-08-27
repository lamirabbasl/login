/**
 * Root layout component for the Next.js application.
 * This file sets up the global HTML structure, applies the Vazirmatn font for Persian text,
 * and defines metadata for SEO and accessibility.
 */

import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

// Initialize Vazirmatn font with Arabic subset for Persian typography support
const vazir = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazir" });

// Define metadata for the application, used for SEO and browser display
export const metadata: Metadata = {
  title: "سامانه احراز هویت ساده",
  description: "احراز هویت سمت کلاینت با Next.js و localStorage",
};

/**
 * RootLayout component wraps all pages with a consistent HTML structure.
 * It applies the Vazirmatn font and sets the language and text direction for Persian (Farsi).
 * @param children - The child components to be rendered within the layout
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazir.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}