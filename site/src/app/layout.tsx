import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "KeyVue — Meer omzet voor makelaars & adviseurs",
  description:
    "Het #1 CRM en Marketing Automation platform speciaal voor makelaars, hypotheek- en assurantieadviseurs. Centraliseer leads, automatiseer opvolging en verhoog je omzet.",
  keywords: ["CRM makelaars", "marketing automation", "lead management", "Realworks koppeling", "KeyVue"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={inter.variable}>
      <body className="antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
