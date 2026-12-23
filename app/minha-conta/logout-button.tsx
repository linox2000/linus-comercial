
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useCart } from "@/app/context/CartContext";
import styles from "./page.module.css";

export default function LogoutButton() {
  const router = useRouter();
  const { clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Erro ao terminar sessão:", error.message);
      setLoading(false);
      return;
    }

    // Limpar o carrinho do cliente
    clearCart();

    router.replace("/entrar");
    router.refresh();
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
