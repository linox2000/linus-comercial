
import type { Metadata } from "next";
import { connection } from "next/server";
import { getProducts } from "@/lib/products/queries";
import CatalogClient from "@/app/catalogo/CatalogClient";

export const instant = false;

export const metadata: Metadata = {
  title: "Computadores",
  description:
    "Descubra computadores profissionais, portáteis e equipamentos de alto desempenho na Linus-Comercial. Soluções tecnológicas para empresas e particulares em Angola.",
  alternates: {
    canonical: "/computadores",
  },
  openGraph: {
    title: "Computadores",
    description:
      "Encontre computadores profissionais e portáteis na Linus-Comercial em Angola.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Computadores",
    description:
      "Encontre computadores profissionais e portáteis na Linus-Comercial em Angola.",
  },
};

export default async function ComputersPage() {
  await connection();

  const products = await getProducts();

  const computers = products.filter(
    (product) => product.category === "Computadores"
  );

  return (
    <CatalogClient
      products={computers}
      title="Os nossos computadores"
      description="Descobre computadores profissionais e equipamentos de alto desempenho para o teu trabalho e negócio."
    />
  );
}
