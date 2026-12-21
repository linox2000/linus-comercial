
import { connection } from "next/server";
import { getProducts } from "@/lib/products/queries";
import CatalogClient from "./CatalogClient";

export const instant = false;

export default async function CatalogPage() {
  await connection();

  const products = await getProducts();

  return <CatalogClient products={products} />;
}
