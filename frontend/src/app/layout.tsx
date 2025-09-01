import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sanavide - Building the Future with Code",
  description: "Leading software development agency specializing in custom applications, AI solutions, and talent acquisition. We deliver exceptional digital experiences.",
  keywords: "software development, AI solutions, custom applications, web development, mobile apps, talent hiring",
  authors: [{ name: "Sanavide" }],
  openGraph: {
    title: "Sanavide - Building the Future with Code",
    description: "Leading software development agency specializing in custom applications, AI solutions, and talent acquisition.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanavide - Building the Future with Code",
    description: "Leading software development agency specializing in custom applications, AI solutions, and talent acquisition.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}