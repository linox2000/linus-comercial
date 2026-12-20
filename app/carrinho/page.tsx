"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

import styles from "./page.module.css";

export default function CartPage() {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity } =
    useCart();

  const formattedTotal = `${totalPrice.toLocaleString("pt-PT")} Kz`;

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <h1>O teu carrinho</h1>
          <p>Tens {totalItems} artigo(s) no teu carrinho.</p>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <h2>O teu carrinho está vazio</h2>

            <p>Ainda não adicionaste nenhum produto.</p>

            <Link href="/catalogo">Explorar catálogo</Link>
          </div>
        ) : (
          <div className={styles.content}>
            <div className={styles.items}>
              {items.map((item) => (
                <article key={item.product.id} className={styles.item}>
                  <div className={styles.itemInfo}>
                    <h2>{item.product.name}</h2>

                    <p>{item.product.brand}</p>

                    <strong>
                      {item.product.price === null
                        ? "Preço sob consulta"
                        : `${item.product.price.toLocaleString("pt-PT")} Kz`}
                    </strong>
                  </div>

                  <div className={styles.actions}>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      Remover
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <aside className={styles.summary}>
              <h2>Resumo da encomenda</h2>

              <p>Artigos: {totalItems}</p>

              <div className={styles.total}>
                <span>Total</span>
                <strong>{formattedTotal}</strong>
              </div>

              <Link
                href="/finalizar-encomenda"
                className={styles.checkoutButton}
              >
                Continuar para encomenda
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
