import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jasia Strona Mocy – YouTuber, Naukowiec, Szydełkowicz",
  description:
    "Cześć! Jestem Jaś – 12-letni YouTuber, pasjonat nauki i szydełkowania. Oglądaj moje filmy, odkrywaj ciekawostki naukowe i sprawdź mój sklep z ręcznie robionymi szydełkowymi gadżetami!",
  keywords: [
    "Jaś YouTuber",
    "dziecięcy YouTuber",
    "nauka dla dzieci",
    "szydełkowanie",
    "Jasia Strona Mocy",
    "filmy dla dzieci",
  ],
  openGraph: {
    title: "Jasia Strona Mocy – YouTuber, Naukowiec, Szydełkowicz",
    description:
      "Odkryj świat Jasia – filmiki, nauka i ręcznie robione cuda szydełkowe!",
    type: "website",
    locale: "pl_PL",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className={nunito.variable}>
      <body className="font-nunito bg-[#FAFAFA] min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
