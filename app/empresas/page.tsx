import Link from "next/link";
import styles from "./page.module.css";
import BusinessQuoteForm from "./business-quote-form";
export const metadata = {
  title: "Soluções Empresariais",
  description:
    "Modernize a sua empresa com computadores profissionais, smartphones, pagamento faseado e suporte técnico da Linus-Comercial.",
};

export default function EmpresasPage() {
  return (
    <div className={styles.businessPage}>
      <section className={styles.businessHero}>
        <span className={styles.businessLabel}>SOLUÇÕES PARA EMPRESAS</span>

        <h1>
          A tecnologia certa para
          <span> impulsionar o seu negócio.</span>
        </h1>

        <p>
          Ajudamos empresas a modernizar os seus equipamentos informáticos com
          soluções profissionais, pagamento faseado e suporte técnico.
        </p>

        <Link href="/servicos" className={styles.businessButton}>
          Conhecer os nossos serviços
        </Link>
      </section>

      <section className={styles.businessSection}>
        <span className={styles.businessLabel}>TECNOLOGIA PARA CRESCER</span>

        <h2>Equipamentos preparados para o seu negócio</h2>

        <div className={styles.businessGrid}>
          <article
            className={styles.businessCard}
            style={{
              backgroundImage: `
        linear-gradient(
          90deg,
          rgba(11, 11, 17, 0.96) 0%,
          rgba(11, 11, 17, 0.78) 55%,
          rgba(11, 11, 17, 0.25) 100%
        ),
        linear-gradient(
          0deg,
          rgba(11, 11, 17, 0.45),
          transparent
        ),
        url("/images/categoria-computadores.webp")
      `,
            }}
          >
            <span>01</span>
            <h3>Computadores profissionais</h3>
            <p>
              Portáteis e computadores de desempenho profissional para equipar
              equipas e melhorar a produtividade.
            </p>
          </article>

          <article
            className={styles.businessCard}
            style={{
              backgroundImage: `
        linear-gradient(
          90deg,
          rgba(11, 11, 17, 0.96) 0%,
          rgba(11, 11, 17, 0.78) 55%,
          rgba(11, 11, 17, 0.25) 100%
        ),
        linear-gradient(
          0deg,
          rgba(11, 11, 17, 0.45),
          transparent
        ),
        url("/images/categoria-smartphones.webp")
      `,
            }}
          >
            <span>02</span>
            <h3>Smartphones profissionais</h3>
            <p>
              Equipamentos móveis para comunicação, gestão e trabalho diário.
            </p>
          </article>

          <article
            className={styles.businessCard}
            style={{
              backgroundImage: `
        linear-gradient(
          90deg,
          rgba(11, 11, 17, 0.96) 0%,
          rgba(11, 11, 17, 0.78) 55%,
          rgba(11, 11, 17, 0.25) 100%
        ),
        linear-gradient(
          0deg,
          rgba(11, 11, 17, 0.45),
          transparent
        ),
        url("/images/categoria-suporte-tecnico.webp")
      `,
            }}
          >
            <span>03</span>
            <h3>Suporte técnico</h3>
            <p>
              Assistência e acompanhamento técnico para manter os equipamentos a
              funcionar.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.paymentSection}>
        <span className={styles.businessLabel}>
          MAIS FLEXIBILIDADE FINANCEIRA
        </span>

        <h2>Modernize hoje. Pague de forma faseada.</h2>

        <p>
          Disponibilizamos condições de pagamento faseado para ajudar a sua
          empresa a adquirir os equipamentos necessários sem comprometer todo o
          capital de uma só vez.
        </p>

        <div className={styles.paymentGrid}>
          <article className={styles.paymentCard}>
            <span>50%</span>
            <h3>Pagamento inicial</h3>
            <p>
              A entrada é realizada antes da aquisição ou importação dos
              equipamentos.
            </p>
          </article>

          <article className={styles.paymentCard}>
            <span>50%</span>
            <h3>Pagamento restante</h3>
            <p>
              O valor restante é pago no mês seguinte, de acordo com as
              condições acordadas.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.quoteSection} id="solicitar-orcamento">
        <div className={styles.quoteHeader}>
          <span className={styles.businessLabel}>PEDIDO DE ORÇAMENTO</span>
          <h2>Conte-nos o que a sua empresa precisa.</h2>
          <p>
            Preencha o formulário e a nossa equipa irá analisar as suas
            necessidades para preparar uma proposta adequada.
          </p>
        </div>

        <BusinessQuoteForm />
      </section>

      <section className={styles.businessCta}>
        <h2>Vamos preparar uma solução para a sua empresa?</h2>

        <p>
          Fale connosco e solicite uma proposta adaptada às necessidades da sua
          equipa.
        </p>

        <a
          href="https://wa.me/244931188804"
          target="_blank"
          rel="noopener noreferrer"
        >
          Solicitar proposta empresarial
        </a>
      </section>
    </div>
  );
}
