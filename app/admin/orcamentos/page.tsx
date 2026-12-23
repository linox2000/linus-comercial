import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import styles from "./page.module.css";
import adminStyles from "../admin.module.css";
import QuoteStatusSelect from "./QuoteStatusSelect";
import BackToDashboard from "../BackToDashboard";
import QuoteDetails from "./QuoteDetails";
export const instant = false;

export default async function OrcamentosPage() {
  await connection();

  const supabase = await createClient();

  const { data: quotes, error } = await supabase
    .from("business_quotes")
    .select(
      `
      id,
      company_name,
      contact_name,
      email,
      phone,
      equipment_type,
      quantity,
      budget,
      description,
      status,
      created_at
    `,
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erro ao carregar orçamentos:", error);
  }

  return (
    <main className={adminStyles.content}>
      <BackToDashboard />

      <h1>Orçamentos Empresariais</h1>

      <p className={adminStyles.subtitle}>
        Acompanha e gere os pedidos de orçamento das empresas.
      </p>

      {error && (
        <p className={styles.errorState}>
          Não foi possível carregar os pedidos de orçamento.
        </p>
      )}

      {!error && quotes?.length === 0 && (
        <p className={styles.emptyState}>
          Ainda não existem pedidos de orçamento.
        </p>
      )}

      {quotes && quotes.length > 0 && (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Empresa</th>
                <th>Responsável</th>
                <th>Contacto</th>
                <th>Equipamento</th>
                <th>Quantidade</th>
                <th>Orçamento</th>
                <th>Descrição</th>
                <th>Data</th>
                <th>Estado</th>
                <th>Detalhes</th>
              </tr>
            </thead>

            <tbody>
              {quotes.map((quote) => (
                <tr key={quote.id}>
                  <td className={styles.companyName}>{quote.company_name}</td>

                  <td className={styles.contactName}>{quote.contact_name}</td>

                  <td>
                    {quote.phone}
                    <br />
                    {quote.email ?? "—"}
                  </td>

                  <td>{quote.equipment_type}</td>

                  <td className={styles.quantity}>{quote.quantity}</td>

                  <td>{quote.budget ?? "Não indicado"}</td>

                  <td className={styles.description}>{quote.description}</td>

                  <td className={styles.date}>
                    {new Date(quote.created_at).toLocaleDateString("pt-PT")}
                  </td>

                  <td>
                    <QuoteStatusSelect
                      quoteId={quote.id}
                      initialStatus={
                        quote.status as
                          | "pending"
                          | "reviewing"
                          | "quoted"
                          | "accepted"
                          | "rejected"
                      }
                    />
                  </td>
                  <td>
                    <QuoteDetails quote={quote} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
