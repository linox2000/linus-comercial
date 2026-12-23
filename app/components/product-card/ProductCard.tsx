"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./ProductCard.module.css";

import type { Product } from "@/lib/products/types";

import { useCart } from "@/app/context/CartContext";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, items } = useCart();

  const productQuantity =
    items.find((item) => item.product.id === product.id)?.quantity ?? 0;

  const formattedPrice =
    product.price === null
      ? "Preço sob consulta"
      : `${product.price.toLocaleString("pt-PT")} Kz`;

  const whatsappLink = `https://wa.me/244931188804?text=${encodeURIComponent(
    `Bom dia. Gostaria de obter informações sobre ${product.name}.`,
  )}`;

  return (
    <article className={styles.productCard}>
      <div
        className={
          product.image
            ? `${styles.productImage} ${styles.productImageWithPhoto}`
            : styles.productImage
        }
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
            className={styles.productPhoto}
          />
        ) : (
          <span className={styles.productInitials}>{product.initials}</span>
        )}

        {product.featured && (
          <span className={styles.featuredBadge}>Destaque</span>
        )}
      </div>

      <div className={styles.productInformation}>
        <span className={styles.productBrand}>{product.brand}</span>

        <h2>{product.name}</h2>

        <p className={styles.productDescription}>{product.description}</p>

        <div className={styles.productAvailability}>
          <span className={styles.availabilityDot}></span>
          {product.availability}
        </div>

        <div className={styles.productBottom}>
          <strong>{formattedPrice}</strong>

          {product.price !== null ? (
            <>
              <button
                type="button"
                className={styles.productButton}
                onClick={() => addToCart(product)}
              >
                {productQuantity > 0
                  ? `No carrinho (${productQuantity})`
                  : "Adicionar ao carrinho"}
              </button>

              {product.href && (
                <Link href={product.href} className={styles.productButton}>
                  Ver detalhes
                </Link>
              )}
            </>
          ) : (
            <a
              href={whatsappLink}
              className={styles.productButton}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
