import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import styles from "./produtos.module.css";
import adminStyles from "../admin.module.css";
import BackToDashboard from "../BackToDashboard";
import ProductForm from "./ProductForm";
import DeleteProductButton from "./DeleteProductButton";

export const instant = false;

export default async function ProdutosPage() {
  await connection();

  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select(
      `
  id,
  name,
  slug,
  category,
  brand,
  description,
  price,
  availability,
  reference,
  initials,
  image,
  images,
  featured,
  specifications
`,
    )
    .order("id", { ascending: true });

  return (
    <main className={adminStyles.content}>
      <BackToDashboard />

      <h1>Gestão de Produtos</h1>

      <p className={adminStyles.subtitle}>
        Consulta e gere os produtos da Linus-Comercial.
      </p>
      <ProductForm />

      {error && (
        <p className={styles.emptyState}>
          Não foi possível carregar os produtos.
        </p>
      )}

      {!error && products?.length === 0 && (
        <p className={styles.emptyState}>
          Ainda não existem produtos registados.
        </p>
      )}

      {products && products.length > 0 && (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Referência</th>
                <th>Categoria</th>
                <th>Marca</th>
                <th>Preço</th>
                <th>Disponibilidade</th>
                <th>Acções</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td className={styles.productName}>{product.name}</td>

                  <td>{product.reference}</td>

                  <td>{product.category}</td>

                  <td>{product.brand}</td>

                  <td className={styles.price}>
                    {product.price !== null
                      ? `${Number(product.price).toLocaleString("pt-PT")} Kz`
                      : "Sob consulta"}
                  </td>

                  <td>{product.availability}</td>

                  <td>
                    <div className="flex items-center gap-3">
                      <ProductForm product={product} />

                      <DeleteProductButton
                        productId={product.id}
                        productName={product.name}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
