
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import styles from "./page.module.css";

export default function RedefinirPalavraPassePage() {
  const router = useRouter();
  const supabase = createClient();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handlePasswordUpdate(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    if (password.length < 8) {
      setErrorMessage("A palavra-passe deve ter pelo menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("As palavras-passe não coincidem.");
      return;
    }

    setIsLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      setErrorMessage(
        "Não foi possível actualizar a palavra-passe. Solicita um novo link de recuperação."
      );
      setIsLoading(false);
      return;
    }

    setSuccessMessage("Palavra-passe actualizada com sucesso.");
    setIsLoading(false);

    setTimeout(() => {
      router.replace("/entrar");
    }, 2000);
  }

  return (
    <main className={styles.recoveryPage}>
      <div className={styles.recoveryCard}>
        <Link href="/" className={styles.logo}>
          Linus<span>-Comercial</span>
        </Link>

        <div className={styles.heading}>
          <h1>Nova palavra-passe</h1>
          <p>Define uma nova palavra-passe para a tua conta.</p>
        </div>

        <form onSubmit={handlePasswordUpdate} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="password">Nova palavra-passe</label>

            <div className={styles.passwordInput}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Mínimo de 8 caracteres"
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="confirmPassword">
              Confirmar palavra-passe
            </label>

            <div className={styles.passwordInput}>
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Repete a palavra-passe"
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>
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
            disabled={isLoading || !!successMessage}
          >
            {isLoading ? "A actualizar..." : "Actualizar palavra-passe"}
          </button>
        </form>

        <p className={styles.loginText}>
          <Link href="/entrar">Voltar ao login</Link>
        </p>
      </div>
    </main>
  );
}
