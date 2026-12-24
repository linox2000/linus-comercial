
"use client";

import { useState } from "react";
import Link from "next/link";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import styles from "./page.module.css";

export default function RecuperarPalavraPassePage() {
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleRecovery(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      await sendPasswordResetEmail(auth, email.trim());

      setSuccessMessage(
        "Se existir uma conta associada a este e-mail, receberás uma mensagem com as instruções para recuperar a palavra-passe.",
      );
    } catch (error) {
      console.error("Erro na recuperação da palavra-passe:", error);

      setErrorMessage(
        "Não foi possível enviar o e-mail. Verifica o endereço e tenta novamente.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className={styles.recoveryPage}>
      <div className={styles.recoveryCard}>
        <Link href="/" className={styles.logo}>
          Linus<span>-Comercial</span>
        </Link>

        <div className={styles.heading}>
          <h1>Recuperar palavra-passe</h1>
          <p>
            Introduz o teu e-mail para receberes as instruções de recuperação
            da tua conta.
          </p>
        </div>

        <form onSubmit={handleRecovery} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="teuemail@exemplo.com"
              autoComplete="email"
              required
            />
          </div>

          {errorMessage && (
            <p className={styles.errorMessage} role="alert">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className={styles.successMessage} role="status">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading ? "A enviar..." : "Enviar instruções"}
          </button>
        </form>

        <p className={styles.loginText}>
          Já te lembras da palavra-passe?{" "}
          <Link href="/entrar">Voltar ao login</Link>
        </p>
      </div>
    </main>
  );
}
