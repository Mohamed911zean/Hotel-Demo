import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Royal Palace Hotel & Suites — Manhattan",
  description:
    "An ultra-luxury 5-star hotel in the heart of Manhattan. Cinematic suites, signature service, an address without equal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
