"use client";

import { useState } from "react";
import styles from "./page.module.css";

const services = [
  "Criação de Websites",
  "E-mail Profissional",
  "Alojamento e Manutenção",
  "Backup e Protecção",
  "Automação Empresarial",
];

export default function BusinessQuoteForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [requestType, setRequestType] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [servicesConfirmed, setServicesConfirmed] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function handleServiceChange(service: string) {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );

    setServicesConfirmed(false);
  }

  function handleRequestTypeChange(type: string) {
    setRequestType(type);
    setEquipmentType("");
    setSelectedServices([]);
    setServicesConfirmed(false);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    setFieldErrors({});

    if (requestType === "servicos" && !servicesConfirmed) {
      setErrorMessage("Clique em Concluído para confirmar os serviços.");
      return;
    }

    if (requestType === "equipamentos" && !equipmentType) {
      setErrorMessage("Seleccione o equipamento pretendido.");
      return;
    }

    if (requestType === "servicos" && selectedServices.length === 0) {
      setErrorMessage("Seleccione pelo menos um serviço.");
      return;
    }

    setIsLoading(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const selectedType =
      requestType === "equipamentos"
        ? equipmentType
        : `Serviços: ${selectedServices.join("; ")}`;

    const payload = {
      companyName: formData.get("companyName"),
      contactName: formData.get("contactName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      equipmentType: selectedType,
      quantity:
        requestType === "equipamentos" ? Number(formData.get("quantity")) : 1,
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
        const errors = result.details?.fieldErrors;

        if (errors) {
          const formattedErrors: Record<string, string> = {};

          Object.entries(errors).forEach(([field, messages]) => {
            if (Array.isArray(messages) && messages.length > 0) {
              formattedErrors[field] = messages[0] as string;
            }
          });

          setFieldErrors(formattedErrors);

          if (Object.keys(formattedErrors).length > 0) {
           setErrorMessage("");
            return;
          }
        }

        throw new Error(result.error || "Não foi possível enviar o pedido.");
      }

      setSuccessMessage(
        "Pedido enviado com sucesso! Entraremos em contacto consigo.",
      );

      form.reset();
      setRequestType("");
      setEquipmentType("");
      setSelectedServices([]);
      setServicesConfirmed(false);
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
            type="text"
            inputMode="email"
            autoComplete="email"
            placeholder="empresa@email.com"
          />
          {fieldErrors.email && (
            <p className={styles.quoteError}>{fieldErrors.email}</p>
          )}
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
          {fieldErrors.phone && (
            <p className={styles.quoteError}>{fieldErrors.phone}</p>
          )}
        </div>

        <div className={styles.quoteField}>
          <label>Tipo de pedido *</label>

          <div className={styles.quoteOptions}>
            <label>
              <input
                type="radio"
                name="requestType"
                value="equipamentos"
                checked={requestType === "equipamentos"}
                onChange={() => handleRequestTypeChange("equipamentos")}
              />
              Equipamentos
            </label>

            <label>
              <input
                type="radio"
                name="requestType"
                value="servicos"
                checked={requestType === "servicos"}
                onChange={() => handleRequestTypeChange("servicos")}
              />
              Serviços
            </label>
          </div>
        </div>

        {requestType === "equipamentos" && (
          <>
            <div className={styles.quoteField}>
              <label htmlFor="equipmentType">Equipamento pretendido *</label>

              <select
                id="equipmentType"
                value={equipmentType}
                onChange={(event) => setEquipmentType(event.target.value)}
                required
              >
                <option value="">Seleccione uma opção</option>
                <option value="Computadores profissionais">
                  Computadores profissionais
                </option>
                <option value="Smartphones profissionais">
                  Smartphones profissionais
                </option>
                <option value="Computadores e smartphones">
                  Computadores e smartphones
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
          </>
        )}

        {requestType === "servicos" && (
          <div className={styles.quoteField}>
            <label>Serviços pretendidos *</label>

            <div className={styles.quoteOptions}>
              {services.map((service) => (
                <label key={service}>
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(service)}
                    onChange={() => handleServiceChange(service)}
                  />
                  {service}
                </label>
              ))}
            </div>

            <button
              type="button"
              className={styles.quoteSubmitButton}
              onClick={() => {
                if (selectedServices.length === 0) {
                  setErrorMessage("Seleccione pelo menos um serviço.");
                  return;
                }

                setErrorMessage("");
                setServicesConfirmed(true);
              }}
            >
              Concluído
            </button>

            {servicesConfirmed && (
              <p className={styles.quoteSuccess} role="status">
                {selectedServices.length} serviço(s) seleccionado(s). Selecção
                confirmada.
              </p>
            )}
          </div>
        )}

        <div className={styles.quoteField}>
          <label htmlFor="budget">Orçamento disponível</label>

          <select id="budget" name="budget" defaultValue="">
            <option value="">Seleccione uma opção</option>

            {requestType === "servicos" && (
              <option value="Até 250.000 Kz">Até 250.000 Kz</option>
            )}

            <option value="Até 500.000 Kz">Até 500.000 Kz</option>

            <option value="500.000 a 1.000.000 Kz">
              500.000 a 1.000.000 Kz
            </option>

            <option value="1.000.000 a 2.500.000 Kz">
              1.000.000 a 2.500.000 Kz
            </option>

            <option value="Acima de 2.500.000 Kz">Acima de 2.500.000 Kz</option>

            <option value="Ainda não definido">Ainda não definido</option>
          </select>
        </div>
      </div>

      <div className={styles.quoteField}>
        <label htmlFor="description">
          {requestType === "servicos"
            ? "Descreva os serviços digitais de que a sua empresa precisa *"
            : "Descreva as necessidades de equipamento da sua empresa *"}
        </label>

        <textarea
          id="description"
          name="description"
          placeholder={
            requestType === "servicos"
              ? "Indique os serviços digitais pretendidos, os objectivos da sua empresa e as funcionalidades ou necessidades específicas..."
              : "Indique os equipamentos, características ou necessidades específicas da sua equipa..."
          }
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
