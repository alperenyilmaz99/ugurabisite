import type { Metadata } from "next";
import { Bebas_Neue, Barlow } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const barlow = Barlow({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yıldız Kaporta Boya | Kazalı Hasar Onarım",
  description:
    "Yıldız Kaporta Boya — kazalı hasar onarım, kaporta boya ve pasta cila hizmetleri. İletişim: 539 615 7996",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body className={`${bebasNeue.variable} ${barlow.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
