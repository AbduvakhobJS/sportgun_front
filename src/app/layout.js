// BU YERDA 'use client' BO'LMASLIGI SHART!
import Footer from "@/components/Footer";
import "./globals.css";
import Navbar from "@/components/Navbar"; 

export const metadata = {
  title: "SPORTGUN.UZ | O'zbekistondagi №1 Airsoft Do'koni",
  description: "Professional airsoft uskunalari, Tokyo Marui, LCT brendlari va servis xizmati.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white">
        {/* Navbar o'zi 'use client' bo'lsa ham, bu yerda ishlayveradi */}
        <Navbar />

        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}