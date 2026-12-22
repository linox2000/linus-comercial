
import { connection } from "next/server";
import { getProducts } from "@/lib/products/queries";
import CatalogClient from "@/app/catalogo/CatalogClient";

export const instant = false;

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
)

}
