import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { LanguageProvider } from "../lib/LanguageContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UniPin - Top Up Game Online Terpercaya",
  description: "Platform top-up game terpercaya dengan berbagai metode pembayaran. Isi ulang game favorit kamu dengan cepat dan aman.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <Providers>
          <LanguageProvider>
            <Navbar />
            <main className="min-h-screen" style={{ background: '#0b1622' }}>
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}
