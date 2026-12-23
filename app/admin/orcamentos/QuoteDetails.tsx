
"use client";

import { useState } from "react";
import styles from "./page.module.css";

interface QuoteDetailsProps {
  quote: {
    company_name: string;
    contact_name: string;
    email: string | null;
    phone: string;
    equipment_type: string;
    quantity: number;
    budget: string | null;
    description: string;
    status: string;
    created_at: string;
  };
}

const statusLabels: Record<string, string> = {
  pending: "Pendente",
  reviewing: "Em análise",
  quoted: "Proposta enviada",
  accepted: "Aceite",
  rejected: "Rejeitado",
};

export default function QuoteDetails({ quote }: QuoteDetailsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={styles.detailsButton}
      >
        Ver detalhes
      </button>

      {isOpen && (
        <div
          className={styles.modalOverlay}
          onClick={() => setIsOpen(false)}
        >
          <section
            className={styles.modalContent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quoteDetailsTitle"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h2 id="quoteDetailsTitle">Detalhes do orçamento</h2>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className={styles.closeButton}
                aria-label="Fechar detalhes"
              >
                ×
              </button>
            </div>

            <div className={styles.detailsGrid}>
              <div>
                <span>Empresa</span>
                <p>{quote.company_name}</p>
              </div>

              <div>
                <span>Responsável</span>
                <p>{quote.contact_name}</p>
              </div>

              <div>
                <span>Telefone</span>
                <p>{quote.phone}</p>
              </div>

              <div>
                <span>E-mail</span>
                <p>{quote.email || "Não indicado"}</p>
              </div>

              <div>
                <span>Equipamento</span>
                <p>{quote.equipment_type}</p>
              </div>

              <div>
                <span>Quantidade</span>
                <p>{quote.quantity}</p>
              </div>

              <div>
                <span>Orçamento disponível</span>
                <p>{quote.budget || "Não indicado"}</p>
              </div>

              <div>
                <span>Estado</span>
                <p>{statusLabels[quote.status] || quote.status}</p>
              </div>

              <div>
                <span>Data do pedido</span>
                <p>
                  {new Date(quote.created_at).toLocaleString("pt-PT")}
                </p>
              </div>
            </div>

            <div className={styles.detailsDescription}>
              <span>Descrição das necessidades</span>
              <p>{quote.description}</p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className={styles.closeModalButton}
            >
              Fechar
            </button>
          </section>
        </div>
      )}
    </>
  );
}
