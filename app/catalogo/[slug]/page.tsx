import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import ProductImageGallery from "./ProductImageGallery";
import Link from "next/link";
import { getProductBySlug } from "@/lib/products/queries";
import styles from "./page.module.css";
import ProductImageZoom from "./ProductImageZoom";
import type { Metadata } from "next";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const instant = false;

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  await connection();
  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produto não encontrado | Linus-Comercial",
    };
  }

  const category = product.category.toLowerCase();

  const description = `${product.name}: ${category} da ${product.brand}, disponível na Linus-Comercial em Angola. Consulte o preço e as características.`;
 
  const image = product.image || undefined;

  return {
    title: product.name,
    description,
    alternates: {
      canonical: `/catalogo/${slug}`,
    },
    openGraph: {
      title: product.name,
      description,
      type: "website",
      images: image ? [{ url: image, alt: product.name }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: product.name,
      description,
      images: image ? [image] : [],
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={<main className={styles.page}>A carregar produto...</main>}
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: ProductPageProps) {
  await connection();

  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <Link href="/catalogo" className={styles.backLink}>
        ← Voltar ao catálogo
      </Link>

      <div className={styles.productDetail}>
        <div className={styles.productImage}>
          {product.images && product.images.length > 0 ? (
            <ProductImageGallery
              images={[
                product.image,
                ...product.images.filter((image) => image !== product.image),
              ].filter((image): image is string => Boolean(image))}
              alt={product.name}
            />
          ) : product.image ? (
            <ProductImageZoom src={product.image} alt={product.name} />
          ) : (
            <div className={styles.productInitials}>{product.initials}</div>
          )}
        </div>

        <section className={styles.productInfo}>
          <div className={styles.productMeta}>
            <span className={styles.category}>{product.category}</span>

            {product.featured && (
              <span className={styles.featured}>Produto em destaque</span>
            )}
          </div>

          <p className={styles.brand}>{product.brand}</p>

          <p className={styles.reference}>Referência: {product.reference}</p>

          <h1 className={styles.productName}>{product.name}</h1>

          <p className={styles.description}>{product.description}</p>

          <h2 className={styles.price}>
            {product.price === null
              ? "Preço sob consulta"
              : `${product.price.toLocaleString("pt-PT")} Kz`}
          </h2>

          <p className={styles.availability}>{product.availability}</p>

          {product.specifications && product.specifications.length > 0 && (
            <section className={styles.specifications}>
              <h2>Especificações técnicas</h2>

              <div className={styles.specificationsList}>
                {product.specifications.map((specification) => (
                  <div
                    key={specification.label}
                    className={styles.specificationRow}
                  >
                    <span>{specification.label}</span>
                    <strong>{specification.value}</strong>
                  </div>
                ))}
              </div>
            </section>
          )}

          <a
            href={`https://wa.me/244931188804?text=${encodeURIComponent(
              `Bom dia. Gostaria de obter informações sobre ${product.name}.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactButton}
          >
            Consultar pelo WhatsApp
          </a>
        </section>
      </div>
    </main>
  );
}
