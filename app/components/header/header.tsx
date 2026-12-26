"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { useCart } from "@/app/context/CartContext";
import styles from "./header.module.css";

export default function Header() {
  const router = useRouter();
  const { totalItems, clearCart } = useCart();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await signOut(auth);

      const response = await fetch("/api/auth/firebase-session", {
        method: "DELETE",
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error("Não foi possível terminar a sessão no servidor.");
      }

      clearCart();
      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Erro ao terminar sessão:", error);
    } finally {
      setIsLoggingOut(false);
    }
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

          <Link href="/empresas" className={styles.businessNavLink}>
            Empresas
          </Link>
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
