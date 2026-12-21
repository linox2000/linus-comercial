
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import styles from "./admin.module.css";

export default function AdminPage() {
  const router = useRouter();
  const supabase = createClient();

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
          <Link href="/admin" className={`${styles.navLink} ${styles.activeLink}`}>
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

          <button
            onClick={handleLogout}
            className={styles.logoutButton}
          >
            Terminar sessão
          </button>
        </header>

        <section className={styles.content}>
          <h2>Visão geral</h2>

          <p className={styles.subtitle}>
            Aqui poderás acompanhar as operações da tua loja.
          </p>
        </section>
      </main>
    </div>
  );
}
