
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import styles from "./page.module.css";

function EntrarForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const next = searchParams.get("next");

  const destination = next === "/finalizar-encomenda" ? next : "/catalogo";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isCapsLockOn, setIsCapsLockOn] = useState(false);

  async function createServerSession(idToken: string) {
    const response = await fetch("/api/auth/firebase-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "same-origin",
      body: JSON.stringify({ idToken }),
    });

    if (!response.ok) {
      throw new Error("Não foi possível criar a sessão no servidor.");
    }
  }

  async function handleGoogleLogin() {
    setErrorMessage("");
    setIsLoading(true);

    try {
      const provider = new GoogleAuthProvider();

      const result = await signInWithPopup(auth, provider);

      const idToken = await result.user.getIdToken();

      await createServerSession(idToken);

      router.replace(destination);
      router.refresh();
    } catch (error) {
      console.error("Erro no login Google:", error);

      setErrorMessage(
        "Não foi possível iniciar a autenticação Google. Tenta novamente."
      );

      setIsLoading(false);
    }
  }

 
async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (isLoading) return;

  setIsLoading(true);
  setErrorMessage("");

  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    const idToken = await result.user.getIdToken();

    await createServerSession(idToken);

    router.replace(destination);
    router.refresh();
  } catch (error) {
    console.error("Erro no login:", error);

    setErrorMessage("E-mail ou palavra-passe incorrectos.");
    setIsLoading(false);
  } finally {
    setIsLoading(false);
  }
}

  return (
    <main className={styles.loginPage}>
      <div className={styles.loginCard}>
        <Link href="/" className={styles.logo}>
          Linus<span>-Comercial</span>
        </Link>

        <div className={styles.heading}>
          <h1>Bem-vindo de volta</h1>
          <p>Entra na tua conta para continuares.</p>
        </div>

        <form onSubmit={handleLogin} className={styles.form}>
          <button
            type="button"
            className={styles.socialButton}
            onClick={handleGoogleLogin}
            disabled={isLoading}
          >
            Continuar com Google
          </button>

          <div className={styles.separator}>
            <span>ou entra com o teu e-mail</span>
          </div>

          <div className={styles.field}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="teu email@exemplo.com"
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Palavra-passe</label>

            <div className={styles.passwordInput}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onKeyDown={(event) =>
                  setIsCapsLockOn(event.getModifierState("CapsLock"))
                }
                onKeyUp={(event) =>
                  setIsCapsLockOn(event.getModifierState("CapsLock"))
                }
                onBlur={() => setIsCapsLockOn(false)}
                placeholder="Introduz a tua palavra-passe"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword
                    ? "Ocultar palavra-passe"
                    : "Mostrar palavra-passe"
                }
              >
                {showPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>

            {isCapsLockOn && (
              <p className={styles.capsLockWarning} role="status">
                ⚠ Caps Lock está activado
              </p>
            )}
          </div>

          <Link
            href="/recuperar-palavra-passe"
            className={styles.forgotPassword}
          >
            Esqueci-me da palavra-passe
          </Link>

          {errorMessage && (
            <p className={styles.errorMessage} role="alert">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading ? "A entrar..." : "Entrar"}
          </button>
        </form>

        <p className={styles.registerText}>
          Ainda não tens conta?{" "}
          <Link
            href={`/criar-conta${next === "/finalizar-encomenda" ? "?next=/finalizar-encomenda" : ""}`}
          >
            Criar conta
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function EntrarPage() {
  return (
    <Suspense
      fallback={
        <main className={styles.loginPage}>
          <div className={styles.loginCard}>
            <p>A carregar...</p>
          </div>
        </main>
      }
    >
      <EntrarForm />
    </Suspense>
  );
}
