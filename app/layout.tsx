import type { Metadata } from "next";
import { Sansation } from "next/font/google";
import Navbar from "@/components/Shared/Navbar";
import "./globals.css";
import Footer from "@/components/Shared/Footer";

const sansation = Sansation({
  weight: "400",
  variable: "--font-sansation",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AISH BLOGS",
  description: "heart touching writing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sansation.variable} antialiased  `}
      >
        <div className="max-w-[90%]">
          <Navbar />
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
