
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Header from "./components/header/header";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import Footer from "./components/footer/footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Linus-Comercial | Tecnologia e Soluções Digitais",
    template: "%s | Linus-Comercial",
  },
  description:
    "Equipamentos tecnológicos, computadores, smartphones e soluções informáticas para particulares e empresas em Angola.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-AO" className={`${plusJakarta.variable} h-full antialiased`}>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer/>
        </CartProvider>
      </body>
    </html>
  );
}
