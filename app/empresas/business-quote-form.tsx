
"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function BusinessQuoteForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      companyName: formData.get("companyName"),
      contactName: formData.get("contactName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      equipmentType: formData.get("equipmentType"),
      quantity: Number(formData.get("quantity")),
      budget: formData.get("budget"),
      description: formData.get("description"),
    };

    try {
      const response = await fetch("/api/business-quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Não foi possível enviar o pedido.",
        );
      }

      setSuccessMessage(
        "Pedido enviado com sucesso! Entraremos em contacto consigo.",
      );

      form.reset();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Ocorreu um erro inesperado. Tente novamente.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form className={styles.quoteForm} onSubmit={handleSubmit}>
      <div className={styles.quoteGrid}>
        <div className={styles.quoteField}>
          <label htmlFor="companyName">Nome da empresa *</label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            placeholder="Ex.: Empresa ABC"
            minLength={2}
            required
          />
        </div>

        <div className={styles.quoteField}>
          <label htmlFor="contactName">Nome do responsável *</label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            placeholder="Nome completo"
            minLength={2}
            required
          />
        </div>

        <div className={styles.quoteField}>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="empresa@email.com"
          />
        </div>

        <div className={styles.quoteField}>
          <label htmlFor="phone">Telefone / WhatsApp *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="923 000 000"
            minLength={9}
            required
          />
        </div>

        <div className={styles.quoteField}>
          <label htmlFor="equipmentType">Equipamento pretendido *</label>
          <select
            id="equipmentType"
            name="equipmentType"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Seleccione uma opção
            </option>
            <option value="Computadores profissionais">
              Computadores profissionais
            </option>
            <option value="Smartphones profissionais">
              Smartphones profissionais
            </option>
            <option value="Computadores e smartphones">
              Computadores e smartphones
            </option>
            <option value="Outro equipamento">
              Outro equipamento
            </option>
          </select>
        </div>

        <div className={styles.quoteField}>
          <label htmlFor="quantity">Quantidade pretendida *</label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min={1}
            max={100}
            defaultValue={1}
            required
          />
        </div>

        <div className={styles.quoteField}>
          <label htmlFor="budget">Orçamento disponível</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="">Seleccione uma opção</option>
            <option value="Até 500.000 Kz">Até 500.000 Kz</option>
            <option value="500.000 a 1.000.000 Kz">
              500.000 a 1.000.000 Kz
            </option>
            <option value="1.000.000 a 2.500.000 Kz">
              1.000.000 a 2.500.000 Kz
            </option>
            <option value="Acima de 2.500.000 Kz">
              Acima de 2.500.000 Kz
            </option>
            <option value="Ainda não definido">
              Ainda não definido
            </option>
          </select>
        </div>
      </div>

      <div className={styles.quoteField}>
        <label htmlFor="description">
          Descreva as necessidades da sua empresa *
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="Indique os equipamentos, características ou necessidades específicas da sua equipa..."
          minLength={10}
          maxLength={2000}
          required
        />
      </div>

      {errorMessage && (
        <p className={styles.quoteError} role="alert">
          {errorMessage}
        </p>
      )}

      {successMessage && (
        <p className={styles.quoteSuccess} role="status">
          {successMessage}
        </p>
      )}

      <button
        type="submit"
        className={styles.quoteSubmitButton}
        disabled={isLoading}
      >
        {isLoading ? "A enviar pedido..." : "Solicitar orçamento"}
      </button>
    </form>
  );
}
