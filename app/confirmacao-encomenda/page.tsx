"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import styles from "./page.module.css";

type Order = {
  order_id: string;
  order_number: number;
  total_amount: number;
};

export default function OrderConfirmationPage() {
  const router = useRouter();

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedOrder = sessionStorage.getItem("linus-order");

    if (!savedOrder) {
      router.replace("/catalogo");
      return;
    }

    try {
      setOrder(JSON.parse(savedOrder));
      setIsLoaded(true);
    } catch {
      sessionStorage.removeItem("linus-order");
      router.replace("/catalogo");
    }
  }, [router]);

  if (!isLoaded || !order) {
    return (
      <main className={styles.page}>
        <p>A carregar confirmação...</p>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <div className={styles.successIcon}>
          ✓
        </div>

        <span className={styles.eyebrow}>
          LINUS-COMERCIAL
        </span>

        <h1>Encomenda recebida!</h1>

        <p className={styles.description}>
          A tua encomenda foi registada com sucesso.
          A nossa equipa entrará em contacto para confirmar
          os próximos passos.
        </p>

        <div className={styles.orderInfo}>
          <span>Número da encomenda</span>
          <strong>#{order.order_number}</strong>
        </div>

        <div className={styles.orderInfo}>
          <span>Valor total</span>
          <strong>
            {Number(order.total_amount).toLocaleString("pt-PT")} Kz
          </strong>
        </div>

        <p className={styles.notice}>
          O estado inicial da encomenda é pendente.
          A confirmação final será feita pela nossa equipa.
        </p>

        <Link href="/catalogo" className={styles.primaryButton}>
          Continuar a explorar
        </Link>
      </div>
    </main>
  );
}