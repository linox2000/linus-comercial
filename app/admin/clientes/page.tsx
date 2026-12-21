
import { createClient } from "@/lib/supabase/server";
import styles from "./clientes.module.css";
import adminStyles from "../admin.module.css";
import BackToDashboard from "../BackToDashboard";

export const instant = false;
import { connection } from "next/server";


export default async function ClientesPage() {
    await connection();
  const supabase = await createClient();

  const { data: customers, error } = await supabase
    .from("customers")
    .select(`
      id,
      name,
      phone,
      email,
      province,
      municipality,
      created_at
    `)
    .order("created_at", { ascending: false });

  return (
    <main className={adminStyles.content}>
        <BackToDashboard/>
      <h1>Gestão de Clientes</h1>

      <p className={adminStyles.subtitle}>
        Consulta e acompanha os clientes da Linus-Comercial.
      </p>

      {error && (
        <p className={styles.emptyState}>
          Não foi possível carregar os clientes.
        </p>
      )}

      {!error && customers?.length === 0 && (
        <p className={styles.emptyState}>
          Ainda não existem clientes registados.
        </p>
      )}

      {customers && customers.length > 0 && (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Telefone</th>
                <th>E-mail</th>
                <th>Província</th>
                <th>Município</th>
                <th>Registado em</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td className={styles.customerName}>
                    {customer.name}
                  </td>
                  <td>{customer.phone}</td>
                  <td>{customer.email || "—"}</td>
                  <td>{customer.province}</td>
                  <td>{customer.municipality}</td>
                  <td>
                    {new Date(customer.created_at).toLocaleDateString("pt-PT")}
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
