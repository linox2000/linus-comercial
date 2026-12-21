"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import styles from "./page.module.css";

type Customer = {
  name: string;
  phone: string;
  email: string;
  province: string;
  municipality: string;
  address: string;
};

export default function OrderReviewPage() {
  const router = useRouter();

  const { items, totalItems, totalPrice, clearCart } = useCart();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleConfirmOrder() {
    if (!customer || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...customer,
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Não foi possível registar a encomenda.",
        );
      }

      // Guardar os dados da encomenda
      sessionStorage.setItem("linus-order", JSON.stringify(result.order));

      // Limpar os dados do cliente
      sessionStorage.removeItem("linus-customer");

      // Limpar o carrinho
      clearCart();

      // Encaminhar para a página de confirmação
      router.push("/confirmacao-encomenda");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Ocorreu um erro inesperado.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }
  useEffect(() => {
    const savedCustomer = sessionStorage.getItem("linus-customer");

    if (!savedCustomer) {
      router.replace("/finalizar-encomenda");
      return;
    }

    try {
      setCustomer(JSON.parse(savedCustomer));
    } catch {
      sessionStorage.removeItem("linus-customer");
      router.replace("/finalizar-encomenda");
      return;
    }

    setIsLoaded(true);
  }, [router]);

  if (!isLoaded || !customer) {
    return (
      <main className={styles.page}>
        <p className={styles.loading}>A carregar revisão da encomenda...</p>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className={styles.page}>
        <div className={styles.empty}>
          <h1>O teu carrinho está vazio</h1>
          <Link href="/catalogo" className={styles.primaryButton}>
            Explorar catálogo
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>ÚLTIMO PASSO</span>
          <h1>Revisão da encomenda</h1>
          <p>
            Confirma os teus dados e os produtos seleccionados antes de
            avançarmos.
          </p>
        </div>

        <div className={styles.content}>
          <section className={styles.card}>
            <div className={styles.sectionHeader}>
              <h2>Dados do cliente</h2>
              <span className={styles.stepNumber}>01</span>
            </div>

            <div className={styles.customerGrid}>
              <div className={styles.infoItem}>
                <span>Nome completo</span>
                <strong>{customer.name}</strong>
              </div>

              <div className={styles.infoItem}>
                <span>Telefone</span>
                <strong>{customer.phone}</strong>
              </div>

              <div className={styles.infoItem}>
                <span>E-mail</span>
                <strong>{customer.email || "Não indicado"}</strong>
              </div>

              <div className={styles.infoItem}>
                <span>Província</span>
                <strong>{customer.province}</strong>
              </div>

              <div className={styles.infoItem}>
                <span>Município</span>
                <strong>{customer.municipality}</strong>
              </div>

              <div className={styles.infoItem}>
                <span>Endereço</span>
                <strong>{customer.address || "Não indicado"}</strong>
              </div>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.sectionHeader}>
              <h2>Produtos seleccionados</h2>
              <span className={styles.stepNumber}>02</span>
            </div>

            <div className={styles.productList}>
              {items.map((item) => (
                <article key={item.product.id} className={styles.product}>
                  <div className={styles.productInfo}>
                    <h3>{item.product.name}</h3>
                    <p>Referência: {item.product.reference}</p>
                    <span>Quantidade: {item.quantity}</span>
                  </div>

                  <div className={styles.productPrice}>
                    <span>Preço unitário</span>
                    <strong>
                      {item.product.price === null
                        ? "Sob consulta"
                        : `${item.product.price.toLocaleString("pt-PT")} Kz`}
                    </strong>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.summaryCard}>
            <div className={styles.sectionHeader}>
              <h2>Resumo da encomenda</h2>
              <span className={styles.stepNumber}>03</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Total de artigos</span>
              <strong>{totalItems}</strong>
            </div>

            <div className={styles.summaryTotal}>
              <span>Subtotal dos produtos com preço definido</span>
              <strong>{totalPrice.toLocaleString("pt-PT")} Kz</strong>
            </div>

            <p className={styles.notice}>
              Os produtos com preço sob consulta serão confirmados
              separadamente. O valor apresentado corresponde apenas aos produtos
              com preço definido.
            </p>
          </section>

          <div className={styles.actions}>
            <Link href="/carrinho" className={styles.secondaryButton}>
              Voltar ao carrinho
            </Link>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={handleConfirmOrder}
              disabled={isSubmitting}
            >
              {isSubmitting ? "A registar encomenda..." : "Confirmar encomenda"}
            </button>
            {errorMessage && (
              <p role="alert" style={{ color: "#ef4444" }}>
                {errorMessage}
              </p>
            )}
          </div>

          <p className={styles.footerNote}>
            A tua encomenda ainda não foi submetida.
          </p>
        </div>
      </div>
    </main>
  );
}
