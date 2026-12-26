import Link from "next/link";
import styles from "./page.module.css";
import BusinessQuoteForm from "./business-quote-form";

export const metadata = {
  title: "Soluções Empresariais | Linus-Comercial",
  description:
    "Soluções tecnológicas para empresas em Angola: computadores profissionais, smartphones, criação de websites, e-mail profissional, alojamento, manutenção e automação empresarial.",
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
          Equipamos a sua empresa com tecnologia profissional e desenvolvemos
          soluções digitais para melhorar a produtividade, fortalecer a presença
          online e simplificar os processos de trabalho.
        </p>

        <a href="#solucoes-digitais" className={styles.businessButton}>
          Soluções digitais para empresas
        </a>
      </section>

      <section id="solucoes-digitais" className={styles.digitalSection}>
        <div className={styles.digitalHeader}>
          <span className={styles.businessLabel}>SERVIÇOS DIGITAIS</span>
          <h2>Soluções digitais para empresas</h2>
          <p>
            Ajudamos a sua empresa a fortalecer a presença online, organizar os
            processos digitais e manter a sua infraestrutura tecnológica em
            funcionamento.
          </p>
        </div>

        <div className={styles.digitalGrid}>
          <article className={styles.digitalCard}>
            <svg
              viewBox="0 0 24 24"
              className={styles.digitalIcon}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
            </svg>

            <h3>Criação de Websites</h3>
            <p>
              Websites institucionais e landing pages profissionais para
              apresentar a sua empresa, serviços e produtos online.
            </p>
          </article>

          <article className={styles.digitalCard}>
            <svg
              viewBox="0 0 24 24"
              className={styles.digitalIcon}
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 7 9-7" />
            </svg>
            <h3>E-mail Profissional</h3>
            <p>
              Configuração de contas de e-mail com o domínio da sua empresa,
              para uma comunicação mais profissional.
            </p>
          </article>

          <article className={styles.digitalCard}>
            <svg
              viewBox="0 0 24 24"
              className={styles.digitalIcon}
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="5" rx="1" />
              <rect x="3" y="10" width="18" height="5" rx="1" />
              <rect x="3" y="17" width="18" height="5" rx="1" />
              <path d="M7 5.5h.01M7 12.5h.01M7 19.5h.01" />
            </svg>
            <h3>Alojamento e Manutenção</h3>
            <p>
              Alojamento de websites, certificado SSL, backups, monitorização,
              actualizações técnicas e suporte remoto.
            </p>
            <span className={styles.digitalPrice}>30.000 Kz / mês</span>
          </article>

          <article className={styles.digitalCard}>
            <svg
              viewBox="0 0 24 24"
              className={styles.digitalIcon}
              aria-hidden="true"
            >
              <path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6z" />
              <rect x="9" y="10" width="6" height="5" rx="1" />
              <path d="M10 10V8a2 2 0 0 1 4 0v2" />
            </svg>
            <h3>Backup e Protecção</h3>
            <p>
              Soluções de cópias de segurança e manutenção técnica para ajudar a
              proteger os dados e a continuidade dos serviços digitais da sua
              empresa.
            </p>
          </article>

          <article className={styles.digitalCard}>
            <svg
              viewBox="0 0 24 24"
              className={styles.digitalIcon}
              aria-hidden="true"
            >
              <path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
              <circle cx="12" cy="12" r="7" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <h3>Automação Empresarial</h3>
            <p>
              Simplificação de tarefas administrativas através de formulários,
              notificações e fluxos de trabalho automatizados, mediante
              orçamento.
            </p>
          </article>
        </div>

        <div className={styles.digitalFooter}>
          <p>
            Precisa de um website para a sua empresa?
            <strong>
              {" "}
              Websites institucionais até 5 páginas a partir de 250.000 Kz.
            </strong>
          </p>
          <Link href="#solicitar-orcamento" className={styles.businessButton}>
            Solicitar orçamento
          </Link>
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
