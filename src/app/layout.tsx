import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Eynna Hair | Premium Human Hair Wigs & Extensions | Sarajevo",
  description:
    "Shop premium 100% human hair wigs, lace front wigs, hair extensions, and toppers at Eynna Hair. Based in Sarajevo, Bosnia & Herzegovina. Free shipping on orders over €150.",
  keywords: [
    "wigs",
    "human hair wigs",
    "lace front wigs",
    "hair extensions",
    "Sarajevo",
    "Bosnia",
    "Eynna Hair",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
