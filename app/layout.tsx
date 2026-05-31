import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sangkara Bambu | Kerajinan Bambu Modern Sustainable",
  description: "Kerajinan alami untuk kehidupan yang lebih bermakna. Sangkara Bambu menghadirkan produk ramah lingkungan handmade dari pengrajin lokal Indonesia.",
  keywords: "bambu, kerajinan lokal, sustainable, eco-friendly, furniture bambu, Indonesia",
  authors: [{ name: "Sangkara Bambu" }],
  openGraph: {
    title: "Sangkara Bambu | Kerajinan Bambu Modern Sustainable",
    description: "Kerajinan alami untuk kehidupan yang lebih bermakna.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-charcoal dark:bg-charcoal dark:text-white">
        {children}
      </body>
    </html>
  );
}
