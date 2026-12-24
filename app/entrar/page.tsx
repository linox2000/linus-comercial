"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  FacebookAuthProvider,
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
        "Não foi possível iniciar a autenticação Google. Tenta novamente.",
      );

      setIsLoading(false);
    }
  }

  async function handleFacebookLogin() {
    setErrorMessage("");
    setIsLoading(true);

    try {
      const provider = new FacebookAuthProvider();
      provider.addScope("email");

      const result = await signInWithPopup(auth, provider);

      const idToken = await result.user.getIdToken();

      await createServerSession(idToken);

      router.replace(destination);
      router.refresh();
    } catch (error) {
      console.error("Erro no login Facebook:", error);
      if (error instanceof Error) {
        console.log("Código do erro:", (error as { code?: string }).code);
        console.log("Mensagem:", error.message);
      }

      setErrorMessage(
        "Não foi possível iniciar a autenticação Facebook. Tenta novamente.",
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
        password,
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
          <div className={styles.socialButtons}>
            <button
              type="button"
              className={styles.socialButton}
              onClick={handleFacebookLogin}
              disabled={isLoading}
            >
              <svg
                className={styles.socialIcon}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#1877F2"
                  d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.08V12h3.045V9.35c0-3.005 1.792-4.665 4.532-4.665 1.312 0 2.686.234 2.686.234v2.953h-1.513c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.47h-2.796v8.38A12.002 12.002 0 0 0 24 12"
                />
              </svg>
              <span>Facebook</span>
            </button>

            <button
              type="button"
              className={styles.socialButton}
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <svg
                className={styles.socialIcon}
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.72 7.18l7.62 5.91c4.45-4.11 7.14-10.17 7.14-17.56z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.9-5.89l-7.62-5.91c-2.12 1.42-4.84 2.26-8.28 2.26-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
              <span>Google</span>
            </button>
          </div>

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
