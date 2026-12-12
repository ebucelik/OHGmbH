import type { Metadata } from "next";
import { Radley, Outfit, Archivo_Black } from "next/font/google";
import "./globals.css";
import Header from "../components/header";
import Footer from "../components/footer";

const outfit = Outfit();
export const radley = Radley({ weight: '400' });
export const archivo = Archivo_Black({ weight: '400' })

export const metadata: Metadata = {
  title: "OH GmbH - Versicherungsmakler & Vermögensberater",
  description: "Ihre Sicherheit in guten Händen mit der Otto Holzmann GmbH.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-title" content="OH-GmbH" />
      </head>
      <body
        className={`${outfit.className} antialiased relative`}
      >
        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
