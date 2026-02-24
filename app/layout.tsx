import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/components/shared/Navbar";
import Footer from "@/app/components/shared/Footer";

export const metadata: Metadata = {
  title: "Fuòco — Modern Italian Restaurant | F-6 Islamabad",
  description:
    "Fuòco is a modern European restaurant in F-6 Islamabad, celebrating Italian culinary tradition through innovation, precise technique, and the finest ingredients.",
  keywords: "Fuoco, Fuòco, Italian restaurant, fine dining, Islamabad, F6",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
