
import type { Metadata } from "next";
import { connection } from "next/server";
import { getProducts } from "@/lib/products/queries";
import CatalogClient from "./CatalogClient";

export const instant = false;

export const metadata: Metadata = {
  title: "Catálogo de Produtos",
  description:
    "Explore o catálogo da Linus-Comercial. Encontre computadores, smartphones e acessórios tecnológicos em Angola, com soluções para particulares e empresas.",
  alternates: {
    canonical: "/catalogo",
  },
  openGraph: {
    title: "Catálogo de Produtos",
    description:
      "Explore computadores, smartphones e acessórios tecnológicos na Linus-Comercial em Angola.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Catálogo de Produtos",
    description:
      "Explore computadores, smartphones e acessórios tecnológicos na Linus-Comercial em Angola.",
  },
};

export default async function CatalogPage() {
  await connection();

  const products = await getProducts();

  return <CatalogClient products={products} />;
}
