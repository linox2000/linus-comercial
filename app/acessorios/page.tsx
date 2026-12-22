
import type { Metadata } from "next";
import { connection } from "next/server";
import { getProducts } from "@/lib/products/queries";
import CatalogClient from "@/app/catalogo/CatalogClient";

export const instant = false;

export const metadata: Metadata = {
  title: "Acessórios Tecnológicos",
  description:
    "Descubra acessórios tecnológicos na Linus-Comercial. Encontre complementos para computadores, smartphones e outros equipamentos em Angola.",
  alternates: {
    canonical: "/acessorios",
  },
  openGraph: {
    title: "Acessórios Tecnológicos",
    description:
      "Explore acessórios tecnológicos para os seus equipamentos na Linus-Comercial em Angola.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Acessórios Tecnológicos",
    description:
      "Explore acessórios tecnológicos para os seus equipamentos na Linus-Comercial em Angola.",
  },
};

export default async function AccessoriesPage() {
  await connection();

  const products = await getProducts();

  const accessories = products.filter(
    (product) => product.category === "Acessórios"
  );

  return (
    <CatalogClient
      products={accessories}
      title="Os nossos acessórios"
      description="Descobre acessórios tecnológicos para complementar os teus equipamentos."
    />
  );
}
