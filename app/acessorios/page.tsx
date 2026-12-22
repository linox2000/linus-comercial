
import { connection } from "next/server";
import { getProducts } from "@/lib/products/queries";
import CatalogClient from "@/app/catalogo/CatalogClient";

export const instant = false;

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
