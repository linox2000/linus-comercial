
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import styles from "./encomendas.module.css";
import adminStyles from "../admin.module.css";

export const instant = false;

const statusLabels: Record<string, string> = {
  pending: "Pendente",
  confirmed: "Confirmada",
  processing: "Em processamento",
  completed: "Concluída",
  cancelled: "Cancelada",
};

export default async function EncomendasPage() {
  await connection();

  const supabase = await createClient();

  const { data: orders, error } = await supabase
    .from("orders")
    .select(`
      id,
      order_number,
      status,
      total_amount,
      created_at,
      customers (
        name,
        phone,
        email
      )
    `)
    .order("created_at", { ascending: false });

  return (
    <main className={adminStyles.content}>
      <h1>Gestão de Encomendas</h1>

      <p className={adminStyles.subtitle}>
        Acompanha todas as encomendas da Linus-Comercial.
      </p>

      {error && (
        <p className={styles.emptyState}>
          Não foi possível carregar as encomendas.
        </p>
      )}

      {!error && orders?.length === 0 && (
        <p className={styles.emptyState}>
          Ainda não existem encomendas registadas.
        </p>
      )}

      {orders && orders.length > 0 && (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>N.º</th>
                <th>Cliente</th>
                <th>Telefone</th>
                <th>Data</th>
                <th>Valor</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => {
                const customer = Array.isArray(order.customers)
                  ? order.customers[0]
                  : order.customers;

                const statusClass =
                  styles[order.status as keyof typeof styles] ??
                  styles.pending;

                return (
                  <tr key={order.id}>
                    <td className={styles.orderNumber}>
                      #{order.order_number}
                    </td>

                    <td className={styles.customerName}>
                      {customer?.name ?? "—"}
                    </td>

                    <td>{customer?.phone ?? "—"}</td>

                    <td>
                      {new Date(order.created_at).toLocaleDateString("pt-PT")}
                    </td>

                    <td className={styles.amount}>
                      {Number(order.total_amount).toLocaleString("pt-PT")} Kz
                    </td>

                    <td>
                      <span className={`${styles.status} ${statusClass}`}>
                        {statusLabels[order.status] ?? order.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
