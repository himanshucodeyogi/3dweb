import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Sony WH‑1000XM6 | Silence, Perfected.",
  description:
    "Flagship wireless noise cancelling headphones, re‑engineered for a world that never stops.",
  openGraph: {
    title: "Sony WH‑1000XM6 | Silence, Perfected.",
    description:
      "Flagship wireless noise cancelling headphones, re‑engineered for a world that never stops.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
