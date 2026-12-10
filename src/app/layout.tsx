import type { Metadata } from "next";
import { Belleza } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const belleza = Belleza({ subsets: ["latin"], weight: "400", variable: "--font-belleza", display: "swap" });

export const metadata: Metadata = {
  title: "Ayurvedagram Bali | Authentic Kerala Ayurveda in Ubud",
  description:
    "Authentic Kerala Ayurveda, Panchakarma and healing retreats in the jungle of Tegallalang, Ubud. Doctors, daily treatments, yoga and farm-to-table food.",
  icons: { icon: "/img/logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={belleza.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
