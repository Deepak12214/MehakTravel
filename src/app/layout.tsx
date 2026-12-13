import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/sites/jetsave/chrome/Header";
import { Footer } from "@/components/sites/jetsave/chrome/Footer";
import { Preloader } from "@/components/sites/jetsave/chrome/Preloader";
import { BackToTop } from "@/components/sites/jetsave/chrome/BackToTop";

export const metadata: Metadata = {
  title: "Home - Jetsave",
  description: "India's leading visa facilitation company. Witness your travel experiences uplifted.",
  icons: { icon: "/sites/jetsave/uploads/2024/05/faviconNeha.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Preloader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
