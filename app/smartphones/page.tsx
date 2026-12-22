
import type { Metadata } from "next";
import { connection } from "next/server";
import { getProducts } from "@/lib/products/queries";
import CatalogClient from "@/app/catalogo/CatalogClient";

export const instant = false;

export const metadata: Metadata = {
  title: "Smartphones",
  description:
    "Descubra smartphones de alto desempenho na Linus-Comercial. Equipamentos para profissionais, criadores de conteúdo e utilização diária em Angola.",
  alternates: {
    canonical: "/smartphones",
  },
  openGraph: {
    title: "Smartphones",
    description:
      "Encontre smartphones para profissionais e criadores de conteúdo na Linus-Comercial em Angola.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Smartphones",
    description:
      "Encontre smartphones para profissionais e criadores de conteúdo na Linus-Comercial em Angola.",
  },
};

export default async function SmartphonesPage() {
  await connection();

  const products = await getProducts();

  const smartphones = products.filter(
    (product) => product.category === "Smartphones"
  );

  return (
    <CatalogClient
      products={smartphones}
      title="Os nossos smartphones"
      description="Descobre smartphones de alto desempenho, ideais para profissionais, criadores de conteúdo e utilização diária."
    />
  );
}
