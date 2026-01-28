import type { Metadata } from "next";
import { Dancing_Script, Playfair_Display } from "next/font/google";
import "./globals.css";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-dancing-script",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Burger Nation | Smash Burgers Artesanales",
  description:
    "Smash burgers con ingredientes reales. Carne fresca, pan artesanal y la mejor experiencia gastronómica. Reservá tu mesa ahora.",
  keywords: [
    "smash burger",
    "hamburguesas artesanales",
    "restaurante",
    "carne fresca",
    "burger nation",
  ],
  openGraph: {
    title: "Burger Nation | Smash Burgers Artesanales",
    description:
      "Smash burgers con ingredientes reales. Carne fresca, pan artesanal y la mejor experiencia gastronómica.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${dancingScript.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
