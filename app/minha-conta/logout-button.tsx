
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { useCart } from "@/app/context/CartContext";
import styles from "./page.module.css";

export default function LogoutButton() {
  const router = useRouter();
  const { clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    try {
      // Terminar sessão no Firebase
      await signOut(auth);

      // Remover o cookie de sessão no servidor
      const response = await fetch("/api/auth/firebase-session", {
        method: "DELETE",
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error("Não foi possível terminar a sessão no servidor.");
      }

      // Limpar o carrinho do cliente
      clearCart();

      router.replace("/entrar");
      router.refresh();
    } catch (error) {
      console.error("Erro ao terminar sessão:", error);
      setLoading(false);
    }
  }

  return (
    <button
      className={styles.logoutButton}
      onClick={handleLogout}
      disabled={loading}
    >
      {loading ? "A terminar sessão..." : "Terminar Sessão"}
    </button>
  );
}
