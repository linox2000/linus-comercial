
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sobre Nós | Linus-Comercial",
  description:
    "Conheça Manuel Lino, Fundador e CEO da Linus-Comercial, e descubra a nossa missão de aproximar pessoas e empresas das melhores soluções tecnológicas em Angola.",
};

const products = [
  "Computadores profissionais e equipamentos de alto desempenho",
  "Smartphones premium",
  "Acessórios e periféricos",
  "Soluções empresariais e serviços de TI",
  "Marketing digital e criação de conteúdos",
];

const values = [
  {
    number: "01",
    title: "Qualidade",
    description:
      "Produtos seleccionados pela sua qualidade, fiabilidade e desempenho.",
  },
  {
    number: "02",
    title: "Confiança",
    description:
      "Transparência, compromisso e relações duradouras com os nossos clientes.",
  },
  {
    number: "03",
    title: "Inovação",
    description:
      "Tecnologia e soluções para acompanhar a evolução das pessoas e dos negócios.",
  },
];

export default function SobreNosPage() {
  return (
    <main className={styles.aboutPage}>
      <section className={styles.aboutHero}>
        <div className={styles.heroContent}>
          <span className={styles.aboutLabel}>
            SOBRE A LINUS-COMERCIAL
          </span>

          <h1>
            Tecnologia que impulsiona
            <span> pessoas e negócios.</span>
          </h1>

          <p>
            Somos uma empresa angolana dedicada a oferecer
            soluções tecnológicas de qualidade, ajudando
            pessoas e empresas a crescer e a trabalhar de
            forma mais eficiente.
          </p>

          <Link href="/catalogo" className={styles.aboutButton}>
            Explorar catálogo
          </Link>
        </div>

        <div className={styles.founderSection}>
          <div className={styles.founderImage}>
            <Image
              src="/images/manuel-lino.webp"
              alt="Manuel Lino, Fundador e CEO da Linus-Comercial"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className={styles.founderCard}>
            <h2>Manuel Lino</h2>
            <span>Fundador e CEO</span>
            <p>
              "A nossa missão é aproximar pessoas e empresas
              da tecnologia que impulsiona o seu crescimento."
            </p>
          </div>
        </div>
      </section>

      <section className={styles.aboutIntro}>
        <div className={styles.introContent}>
          <span className={styles.aboutLabel}>QUEM SOMOS</span>

          <h2>
            Mais do que tecnologia.
            <span> Criamos soluções.</span>
          </h2>

          <p>
            A Linus-Comercial nasceu com o propósito de
            disponibilizar equipamentos tecnológicos de
            qualidade e soluções informáticas adaptadas às
            necessidades de particulares, profissionais e
            empresas em Angola.
          </p>
        </div>

        <div className={styles.productsSection}>
          <h2>O que vendemos e oferecemos</h2>

          <ul>
            {products.map((product) => (
              <li key={product}>{product}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.aboutValues}>
        {values.map((value) => (
          <article key={value.number}>
            <span>{value.number}</span>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </article>
        ))}
      </section>

      <section className={styles.ceoMessage}>
        <span className={styles.aboutLabel}>UMA MENSAGEM DO FUNDADOR</span>

        <h2>Olá, sou o Manuel Lino.</h2>

        <p>
          Criei a Linus-Comercial com uma visão clara:
          tornar a tecnologia de qualidade mais acessível
          e ajudar pessoas e empresas a encontrar as
          ferramentas certas para crescer.
        </p>

        <p>
          Acredito que cada cliente merece mais do que um
          produto. Merece orientação, confiança e
          acompanhamento. É esse compromisso que procuramos
          levar a cada relação que construímos.
        </p>

        <strong>Manuel Lino</strong>
        <span>Fundador e CEO — Linus-Comercial</span>
      </section>
    </main>
  );
}
