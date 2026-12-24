
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  createUserWithEmailAndPassword,
  FacebookAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  signOut,
} from "firebase/auth";

import { auth } from "@/lib/firebase/client";
import styles from "./page.module.css";

function CriarContaForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const next = searchParams.get("next");
  const destination =
    next === "/finalizar-encomenda" ? next : "/catalogo";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [capsLockField, setCapsLockField] = useState<
    "password" | "confirmPassword" | null
  >(null);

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

  async function handleRegister(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setErrorMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("As palavras-passe não coincidem.");
      return;
    }

    if (password.length < 8) {
      setErrorMessage(
        "A palavra-passe deve ter pelo menos 8 caracteres.",
      );
      return;
    }

    setIsLoading(true);

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      await updateProfile(result.user, {
        displayName: name.trim(),
      });

      const idToken = await result.user.getIdToken();

      await createServerSession(idToken);

      router.replace(destination);
      router.refresh();
    } catch (error) {
      console.error("Erro no registo:", error);

      await signOut(auth).catch(() => {});

      const firebaseError = error as { code?: string };

      if (firebaseError.code === "auth/email-already-in-use") {
        setErrorMessage("Este endereço de e-mail já está registado.");
      } else if (firebaseError.code === "auth/invalid-email") {
        setErrorMessage("O endereço de e-mail não é válido.");
      } else if (firebaseError.code === "auth/weak-password") {
        setErrorMessage("A palavra-passe é demasiado fraca.");
      } else {
        setErrorMessage(
          "Não foi possível criar a conta. Tenta novamente.",
        );
      }

      setIsLoading(false);
    }
  }

  async function handleGoogleRegister() {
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
      console.error("Erro no registo Google:", error);

      await signOut(auth).catch(() => {});

      setErrorMessage(
        "Não foi possível iniciar o registo com Google. Tenta novamente.",
      );

      setIsLoading(false);
    }
  }

  async function handleFacebookRegister() {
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
    console.error("Erro no registo Facebook:", error);

    await signOut(auth).catch(() => {});

    setErrorMessage(
      "Não foi possível iniciar o registo com Facebook. Tenta novamente."
    );

    setIsLoading(false);
  }
}

  return (
    <main className={styles.registerPage}>
      <div className={styles.registerCard}>
        <Link href="/" className={styles.logo}>
          Linus<span>-Comercial</span>
        </Link>

        <div className={styles.heading}>
          <h1>Criar uma conta</h1>
          <p>Regista-te para começares a tua experiência connosco.</p>
        </div>

        <div className={styles.socialButtons}>
  <button
    type="button"
    className={styles.socialButton}
    onClick={handleFacebookRegister}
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
    onClick={handleGoogleRegister}
    disabled={isLoading}
  >
    <svg
      className={styles.socialIcon}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.72 7.18l7.62 5.91c4.45-4.11 7.14-10.17 7.14-17.56z" />
      <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.89l-7.62-5.91c-2.12 1.42-4.84 2.26-8.28 2.26-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
    <span>Google</span>
  </button>
</div>

        <div className={styles.separator}>
          <span>ou regista-te com o teu e-mail</span>
        </div>

        <form onSubmit={handleRegister} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="name">Nome completo</label>
            <input
              id="name"
              type="text"
              placeholder="O teu nome"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="exemplo@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Palavra-passe</label>

            <div className={styles.passwordInput}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Mínimo de 8 caracteres"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onKeyDown={(event) =>
                  setCapsLockField(
                    event.getModifierState("CapsLock")
                      ? "password"
                      : null,
                  )
                }
                onKeyUp={(event) =>
                  setCapsLockField(
                    event.getModifierState("CapsLock")
                      ? "password"
                      : null,
                  )
                }
                onBlur={() => setCapsLockField(null)}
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

            {capsLockField === "password" && (
              <p className={styles.capsLockWarning} role="status">
                ⚠ Caps Lock está activado
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="confirmPassword">
              Confirmar palavra-passe
            </label>

            <div className={styles.passwordInput}>
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Repete a palavra-passe"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                onKeyDown={(event) =>
                  setCapsLockField(
                    event.getModifierState("CapsLock")
                      ? "confirmPassword"
                      : null,
                  )
                }
                onKeyUp={(event) =>
                  setCapsLockField(
                    event.getModifierState("CapsLock")
                      ? "confirmPassword"
                      : null,
                  )
                }
                onBlur={() => setCapsLockField(null)}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Ocultar confirmação da palavra-passe"
                    : "Mostrar confirmação da palavra-passe"
                }
              >
                {showConfirmPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>

            {capsLockField === "confirmPassword" && (
              <p className={styles.capsLockWarning} role="status">
                ⚠ Caps Lock está activado
              </p>
            )}
          </div>

          {errorMessage && (
            <p className={styles.errorMessage}>{errorMessage}</p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading ? "A criar conta..." : "Criar conta"}
          </button>
        </form>

        <p className={styles.loginText}>
          Já tens uma conta?{" "}
          <Link
            href={`/entrar${
              destination === "/finalizar-encomenda"
                ? "?next=/finalizar-encomenda"
                : ""
            }`}
          >
            Entrar
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function CriarContaPage() {
  return (
    <Suspense
      fallback={
        <main className={styles.registerPage}>
          <div className={styles.registerCard}>
            <p>A carregar...</p>
          </div>
        </main>
      }
    >
      <CriarContaForm />
    </Suspense>
  );
}
