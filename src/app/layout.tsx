import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Buzón del Polo Norte",
  description:
    "Envía tu carta al Polo Norte y recibe una cálida postal navideña de respuesta de Santa Claus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${plusJakarta.variable} ${lora.variable}`}>
      <body className="min-h-screen bg-[#FAF6F0] font-sans text-[#2C1810] antialiased selection:bg-[#9B1C1C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
