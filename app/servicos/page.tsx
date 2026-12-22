
import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "Serviços",
  description:
    "Conheça os serviços de informática, redes, cibersegurança, marketing digital e consultoria tecnológica da Linus-Comercial em Angola.",
};

const services = [
  {
    number: "01",
    title: "Suporte informático",
    description:
      "Instalação, configuração, manutenção e resolução de problemas em computadores e sistemas informáticos.",
  },
  {
    number: "02",
    title: "Redes e infraestruturas",
    description:
      "Instalação e configuração de redes empresariais, equipamentos de rede e servidores.",
  },
  {
    number: "03",
    title: "Cibersegurança",
    description:
      "Soluções e boas práticas para proteger equipamentos, sistemas e informação empresarial.",
  },
  {
    number: "04",
    title: "Marketing digital",
    description:
      "Estratégias digitais, gestão de presença online e criação de conteúdos para empresas e marcas.",
  },
  {
    number: "05",
    title: "Consultoria tecnológica",
    description:
      "Aconselhamento tecnológico para ajudar empresas a escolher e implementar as soluções adequadas.",
  },
];

export default function ServicosPage() {
  return (
    <div className={styles.servicesPage}>
      <section className={styles.servicesHero}>
        <span className={styles.servicesLabel}>
          AS NOSSAS SOLUÇÕES
        </span>

        <h1>
          Tecnologia e serviços
          <span> para fazer crescer o teu negócio.</span>
        </h1>

        <p>
          Disponibilizamos soluções tecnológicas e serviços
          informáticos para particulares, profissionais
          e empresas que procuram eficiência, segurança
          e crescimento.
        </p>

        <Link href="/sobre-nos" className={styles.servicesButton}>
          Conhecer a Linus-Comercial
        </Link>
      </section>

      <section className={styles.servicesSection}>
        <span className={styles.servicesLabel}>
          O QUE FAZEMOS
        </span>

        <h2>As nossas áreas de serviço</h2>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <article
              key={service.number}
              className={styles.serviceCard}
            >
              <span className={styles.serviceNumber}>
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.servicesCta}>
        <h2>Precisas de uma solução tecnológica?</h2>

        <p>
          Fala connosco e apresenta-nos as necessidades
          do teu negócio. Vamos ajudar-te a encontrar
          a solução adequada.
        </p>

        <a
          href="https://wa.me/244931188804"
          target="_blank"
          rel="noopener noreferrer"
        >
          Solicitar atendimento
        </a>
      </section>
    </div>
  );
}
