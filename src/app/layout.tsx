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
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/site.webmanifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <meta name="apple-mobile-web-app-title" content="OH-GmbH" />
        <link rel="manifest" href="/site.webmanifest" />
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
