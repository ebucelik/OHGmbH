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
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link href="https://oh-gmbh.at/favicon-32x32.png" rel="shortcut icon" type="image/x-icon" />
        <link href="https://oh-gmbh.at/apple-touch-icon.png" rel="apple-touch-icon" />
        <link rel="icon" type="image/png" sizes="255x255" href="/icon-255x255.png" />
        <link rel="icon" type="image/png" sizes="560x560" href="/icon-560x560.png" />
        <link rel="icon" type="image/png" sizes="1024x1024" href="/icon-1024x1024.png" />
        <link rel="icon" type="image/png" sizes="1200x1200" href="/icon-1200x1200.png" />
        <link rel="apple-touch-icon" sizes="57x57" href="/apple-icon-57x57.png" />
        <link rel="apple-touch-icon" sizes="60x60" href="/apple-icon-60x60.png" />
        <link rel="apple-touch-icon" sizes="72x72" href="/apple-icon-72x72.png" />
        <link rel="apple-touch-icon" sizes="76x76" href="/apple-icon-76x76.png" />
        <link rel="apple-touch-icon" sizes="114x114" href="/apple-icon-114x114.png" />
        <link rel="apple-touch-icon" sizes="120x120" href="/apple-icon-120x120.png" />
        <link rel="apple-touch-icon" sizes="144x144" href="/apple-icon-144x144.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/apple-icon-152x152.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/android-icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/android-icon-512x512.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <meta name="msapplication-TileImage" content="/ms-icon-144x144.png" />
        <link rel="apple-touch-icon" sizes="167x167" href="/apple-icon-167x167.png" />
        <link rel="apple-touch-icon" sizes="87x87" href="/apple-icon-87x87.png" />
        <link rel="apple-touch-icon" sizes="80x80" href="/apple-icon-80x80.png" />
        <link rel="apple-touch-icon" sizes="58x58" href="/apple-icon-58x58.png" />
        <link rel="apple-touch-icon" sizes="40x40" href="/apple-icon-40x40.png" />
        <link rel="icon" type="image/png" sizes="108x108" href="/android-icon-108x108.png" />
        <link rel="icon" type="image/png" sizes="162x162" href="/android-icon-162x162.png" />
        <link rel="icon" type="image/png" sizes="216x216" href="/android-icon-216x216.png" />
        <link rel="icon" type="image/png" sizes="324x324" href="/android-icon-324x324.png" />
        <link rel="icon" type="image/png" sizes="432x432" href="/android-icon-432x432.png" />
        <link rel="icon" type="image/png" sizes="128x128" href="/icon-128x128.png" />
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
