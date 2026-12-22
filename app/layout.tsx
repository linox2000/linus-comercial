import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "./components/header/header";
import "./globals.css";

import { CartProvider } from "./context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.linus-comercial.com"),

  title: {
    default: "Linus-Comercial | Tecnologia e Soluções Digitais",
    template: "%s | Linus-Comercial",
  },

  description:
    "Equipamentos tecnológicos, computadores, smartphones e soluções informáticas para particulares e empresas em Angola.",

  openGraph: {
    siteName: "Linus-Comercial",
    locale: "pt_AO",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-AO"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
