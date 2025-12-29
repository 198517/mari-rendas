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

export const metadata: Metadata = {
  title: "Rendas da Mariazinha - Ceará",
  description: "Autênticas Rendas do Ceará feitas à mão. Bilro, Filé e Labirinto.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased font-sans bg-cream-50 text-charcoal-900 selection:bg-gold-200`}
      >
        {children}
      </body>
    </html>
  );
}
