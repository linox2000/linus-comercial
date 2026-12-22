
import { connection } from "next/server";
import { getProducts } from "@/lib/products/queries";
import CatalogClient from "@/app/catalogo/CatalogClient";

export const instant = false;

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
