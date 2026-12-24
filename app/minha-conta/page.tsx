
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getFirebaseSessionUser } from "@/lib/firebase/session";
import { getCustomerByFirebaseUid } from "@/lib/firebase/customer";
import { supabaseServer } from "@/lib/supabase-server";
import LogoutButton from "./logout-button";
import styles from "./page.module.css";

export const instant = false;

const statusLabels: Record<string, string> = {
  pending: "Pendente",
  confirmed: "Confirmada",
  processing: "Em processamento",
  completed: "Concluída",
  cancelled: "Cancelada",
};

const statusClasses: Record<string, string> = {
  pending: "statusPending",
  confirmed: "statusConfirmed",
  processing: "statusProcessing",
  completed: "statusCompleted",
  cancelled: "statusCancelled",
};

function formatPrice(value: number | string | null) {
  const amount = Number(value ?? 0);

  return `${new Intl.NumberFormat("pt-PT").format(amount)} Kz`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-PT", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default async function MinhaContaPage() {
  await connection();

  // 1. Validar a sessão Firebase
  const user = await getFirebaseSessionUser();

  if (!user) {
    redirect("/entrar");
  }

  // 2. Identificar o perfil associado ao Firebase UID
  const customer = await getCustomerByFirebaseUid(user.uid);

  // 3. Consultar as encomendas do cliente
  const { data: orders, error: ordersError } = customer
    ? await supabaseServer
        .from("orders")
        .select(`
          id,
          order_number,
          status,
          total_amount,
          created_at,
          order_items (
            id,
            product_name,
            product_reference,
            quantity,
            unit_price
          )
        `)
        .eq("customer_id", customer.id)
        .order("created_at", { ascending: false })
    : { data: [], error: null };

  if (ordersError) {
    console.error("Erro ao consultar encomendas:", ordersError.message);
  }

  return (
    <main className={styles.accountPage}>
      <div className={styles.accountContainer}>
        <header className={styles.accountHeader}>
          <h1>Minha Conta</h1>
          <p>Bem-vindo à sua área de cliente.</p>
        </header>

        <section className={styles.accountCard}>
          <h2>Dados da Conta</h2>

          <div className={styles.accountInfo}>
            <span>Endereço de e-mail</span>
            <strong>{user.email ?? "Não disponível"}</strong>
          </div>

          <LogoutButton />
        </section>

        <section className={styles.ordersSection}>
          <div className={styles.ordersHeader}>
            <div>
              <h2>Histórico de Encomendas</h2>
              <p>Acompanhe as suas compras na Linus-Comercial.</p>
            </div>

            <span className={styles.ordersCount}>
              {orders?.length ?? 0} encomendas
            </span>
          </div>

          {ordersError ? (
            <div className={styles.emptyOrders}>
              <h3>Não foi possível carregar as encomendas.</h3>
              <p>Por favor, tente novamente mais tarde.</p>
            </div>
          ) : !customer ? (
            <div className={styles.emptyOrders}>
              <h3>Perfil de cliente não encontrado.</h3>
              <p>Contacte-nos para obter assistência.</p>
            </div>
          ) : !orders || orders.length === 0 ? (
            <div className={styles.emptyOrders}>
              <h3>Ainda não tem encomendas.</h3>
              <p>Quando fizer uma compra, poderá acompanhá-la aqui.</p>
            </div>
          ) : (
            <div className={styles.ordersList}>
              {orders.map((order) => (
                <article
                  key={order.id}
                  className={styles.orderCard}
                >
                  <div className={styles.orderSummary}>
                    <div className={styles.orderMainInfo}>
                      <span className={styles.orderNumber}>
                        Encomenda #{order.order_number}
                      </span>

                      <span className={styles.orderDate}>
                        {formatDate(order.created_at)}
                      </span>
                    </div>

                    <div className={styles.orderRightInfo}>
                      <span
                        className={`${styles.orderStatus} ${
                          styles[
                            statusClasses[order.status] ??
                              "statusPending"
                          ]
                        }`}
                      >
                        {statusLabels[order.status] ?? order.status}
                      </span>

                      <strong className={styles.orderTotal}>
                        {formatPrice(order.total_amount)}
                      </strong>
                    </div>
                  </div>

                  <details className={styles.orderDetails}>
                    <summary>Ver detalhes da encomenda</summary>

                    <div className={styles.orderItems}>
                      {order.order_items?.length ? (
                        order.order_items.map((item) => (
                          <div
                            key={item.id}
                            className={styles.orderItem}
                          >
                            <div className={styles.orderItemInfo}>
                              <strong>{item.product_name}</strong>
                              <span>
                                Referência: {item.product_reference}
                              </span>
                              <span>Quantidade: {item.quantity}</span>
                            </div>

                            <strong className={styles.orderItemPrice}>
                              {formatPrice(
                                Number(item.unit_price ?? 0) *
                                  item.quantity
                              )}
                            </strong>
                          </div>
                        ))
                      ) : (
                        <p>Não existem detalhes disponíveis.</p>
                      )}
                    </div>
                  </details>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
