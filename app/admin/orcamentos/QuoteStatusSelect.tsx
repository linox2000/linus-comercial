
"use client";

import { useState } from "react";

type QuoteStatus =
  | "pending"
  | "reviewing"
  | "quoted"
  | "accepted"
  | "rejected";

interface QuoteStatusSelectProps {
  quoteId: string;
  initialStatus: QuoteStatus;
}

const statusLabels: Record<QuoteStatus, string> = {
  pending: "Pendente",
  reviewing: "Em análise",
  quoted: "Proposta enviada",
  accepted: "Aceite",
  rejected: "Rejeitado",
};

export default function QuoteStatusSelect({
  quoteId,
  initialStatus,
}: QuoteStatusSelectProps) {
  const [status, setStatus] = useState<QuoteStatus>(initialStatus);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(
    event: React.ChangeEvent<HTMLSelectElement>,
  ) {
    const newStatus = event.target.value as QuoteStatus;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/business-quotes/${quoteId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Não foi possível actualizar o estado.",
        );
      }

      setStatus(newStatus);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocorreu um erro inesperado.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <select
        value={status}
        onChange={handleChange}
        disabled={loading}
        aria-label="Alterar estado do orçamento"
        style={{
          padding: "7px 10px",
          borderRadius: "8px",
          border: "1px solid #263449",
          background: "#1b2638",
          color: "#f8fafc",
          cursor: loading ? "wait" : "pointer",
          opacity: loading ? 0.6 : 1,
        }}
      >
        {Object.entries(statusLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      {error && (
        <p style={{ color: "#f87171", fontSize: "12px", marginTop: "6px" }}>
          {error}
        </p>
      )}
    </div>
  );
}
