"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import styles from "./admin.module.css";

interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalSales: number;
}

export default function AdminPage() {
  const router = useRouter();
  const supabase = createClient();

  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalSales: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const { data, error } = await supabase
        .from("orders")
        .select("status, total_amount");

      if (error) {
        setError("Não foi possível carregar os indicadores.");
        setLoading(false);
        return;
      }

      const orders = data ?? [];

      setStats({
        totalOrders: orders.length,
        pendingOrders: orders.filter((order) => order.status === "pending")
          .length,
        completedOrders: orders.filter((order) => order.status === "completed")
          .length,
        totalSales: orders.reduce(
          (total, order) => total + Number(order.total_amount || 0),
          0,
        ),
      });

      setLoading(false);
    }

    loadDashboard();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          LINUS<span>.</span>
        </div>

        <nav className={styles.navigation}>
          <Link
            href="/admin"
            className={`${styles.navLink} ${styles.activeLink}`}
          >
            Visão geral
          </Link>

          <Link href="/admin/encomendas" className={styles.navLink}>
            Encomendas
          </Link>

          <Link href="/admin/produtos" className={styles.navLink}>
            Produtos
          </Link>

          <Link href="/admin/clientes" className={styles.navLink}>
            Clientes
          </Link>
          <Link href="/admin/orcamentos" className={styles.navLink}>
            Orçamentos empresariais
          </Link>
        </nav>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1>Painel de Administração</h1>
            <p className={styles.subtitle}>
              Bem-vindo à gestão da Linus-Comercial.
            </p>
          </div>

          <button onClick={handleLogout} className={styles.logoutButton}>
            Terminar sessão
          </button>
        </header>

        <section className={styles.content}>
          <h2>Visão geral</h2>

          <p className={styles.subtitle}>
            Acompanha os principais indicadores da tua loja.
          </p>

          {error && <p className={styles.subtitle}>{error}</p>}

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <p className={styles.statLabel}>Total de encomendas</p>
              <p className={styles.statValue}>
                {loading ? "..." : stats.totalOrders}
              </p>
              <p className={styles.statDescription}>
                Todas as encomendas registadas
              </p>
            </div>

            <div className={styles.statCard}>
              <p className={styles.statLabel}>Encomendas pendentes</p>
              <p className={styles.statValue}>
                {loading ? "..." : stats.pendingOrders}
              </p>
              <p className={styles.statDescription}>Aguardam confirmação</p>
            </div>

            <div className={styles.statCard}>
              <p className={styles.statLabel}>Encomendas concluídas</p>
              <p className={styles.statValue}>
                {loading ? "..." : stats.completedOrders}
              </p>
              <p className={styles.statDescription}>Encomendas finalizadas</p>
            </div>

            <div className={styles.statCard}>
              <p className={styles.statLabel}>Volume de vendas</p>
              <p className={styles.statValue}>
                {loading
                  ? "..."
                  : `${stats.totalSales.toLocaleString("pt-PT")} Kz`}
              </p>
              <p className={styles.statDescription}>
                Valor total das encomendas registadas
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
