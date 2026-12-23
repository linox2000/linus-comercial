
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import { createClient } from "@/lib/supabase/client";
import styles from "./header.module.css";

export default function Header() {
  const router = useRouter();
  const { totalItems, clearCart } = useCart();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(
    null
  );
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session?.user);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session?.user);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    setIsLoggingOut(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Erro ao terminar sessão:", error.message);
      setIsLoggingOut(false);
      return;
    }

    clearCart();

    router.replace("/");
    router.refresh();
  }

  return (
    <header className={styles.siteHeader}>
      <div className={styles.headerContainer}>
        <Link href="/" className={styles.brand}>
          <Image
            src="/logo-linus.webp"
            alt="Logótipo Linus-Comercial"
            width={55}
            height={55}
            priority
          />
          <span>
            LINUS<span className={styles.brandHighlight}>-COMERCIAL</span>
          </span>
        </Link>

        <nav className={styles.mainNav}>
          <Link href="/">Início</Link>
          <Link href="/computadores">Computadores</Link>
          <Link href="/smartphones">Smartphones</Link>
          <Link href="/servicos">Serviços</Link>
          <Link href="/empresas">Empresas</Link>
          <Link href="/sobre-nos">Sobre Nós</Link>
        </nav>

        <div className={styles.headerActions}>
          {isAuthenticated === true ? (
            <>
              <Link href="/minha-conta" className={styles.loginButton}>
                Minha Conta
              </Link>

              <button
                type="button"
                className={styles.logoutButton}
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? "A sair..." : "Sair"}
              </button>
            </>
          ) : isAuthenticated === false ? (
            <>
              <Link href="/entrar" className={styles.loginButton}>
                Entrar
              </Link>

              <Link href="/criar-conta" className={styles.registerButton}>
                Criar Conta
              </Link>
            </>
          ) : null}

          <Link href="/carrinho" className={styles.cartLink}>
            Carrinho ({totalItems})
          </Link>
        </div>
      </div>
    </header>
  );
}
