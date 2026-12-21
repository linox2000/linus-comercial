
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/products/types";

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("Erro ao carregar produtos:", error.message);
    throw new Error("Não foi possível carregar os produtos.");
  }

  return (data ?? []) as Product[];
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Erro ao carregar produto:", error.message);
    throw new Error("Não foi possível carregar o produto.");
  }

  return data as Product | null;
}
