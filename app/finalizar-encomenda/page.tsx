
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import styles from "./page.module.css";

export default function CheckoutPage() {
  const router = useRouter();

  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    province: "",
    municipality: "",
    address: "",
  });

  useEffect(() => {
    async function checkAuthentication() {
      const supabase = createClient();

      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/entrar?next=/finalizar-encomenda");
        return;
      }

      setFormData((current) => ({
        ...current,
        name: user.user_metadata?.full_name ?? "",
        email: user.email ?? "",
      }));

      setIsCheckingAuth(false);
    }

    checkAuthentication();
  }, [router]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    sessionStorage.setItem(
      "linus-customer",
      JSON.stringify(formData)
    );

    router.push("/revisao-encomenda");
  }

  if (isCheckingAuth) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <p>A verificar autenticação...</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link href="/carrinho" className={styles.backLink}>
          ← Voltar ao carrinho
        </Link>

        <div className={styles.heading}>
          <h1>Finalizar encomenda</h1>
          <p>
            Preenche os teus dados para continuarmos com a encomenda.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="name">Nome completo</label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="O teu nome completo"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="phone">Número de telefone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+244 9XX XXX XXX"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">E-mail (opcional)</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="exemplo@email.com"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="province">Província</label>
            <input
              id="province"
              name="province"
              value={formData.province}
              onChange={handleChange}
              placeholder="Ex.: Benguela"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="municipality">Município</label>
            <input
              id="municipality"
              name="municipality"
              value={formData.municipality}
              onChange={handleChange}
              placeholder="Ex.: Benguela"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="address">Endereço (opcional)</label>
            <input
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Rua, bairro ou referência"
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Continuar
          </button>
        </form>
      </div>
    </main>
  );
}
