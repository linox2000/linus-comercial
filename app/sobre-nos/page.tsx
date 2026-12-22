
import Link from "next/link";
import styles from './page.module.css'

export const metadata = {
  title: "Sobre Nós",
  description:
    "Conheça a Linus-Comercial, uma empresa angolana dedicada à tecnologia, equipamentos informáticos e soluções digitais.",
};

export default function SobreNosPage() {
  return (
    <div className={styles.aboutPage}>
      <section className={styles.aboutHero}>
        <span className={styles.aboutLabel}>
          SOBRE A LINUS-COMERCIAL
        </span>

        <h1>
          Tecnologia que transforma
          <span> oportunidades em resultados.</span>
        </h1>

        <p>
          Somos uma empresa angolana dedicada a aproximar
          pessoas e empresas das melhores soluções
          tecnológicas, ajudando-as a crescer e a trabalhar
          de forma mais eficiente.
        </p>

        <Link href="/catalogo" className={styles.aboutButton}>
          Explorar catálogo
        </Link>
      </section>

      <section className={styles.aboutIntro}>
        <div>
          <span className={styles.aboutLabel}>QUEM SOMOS</span>
          <h2>Mais do que tecnologia. Criamos soluções.</h2>
        </div>

        <p>
          A Linus-Comercial nasceu com o propósito de
          disponibilizar equipamentos tecnológicos de
          qualidade e soluções informáticas adaptadas às
          necessidades de particulares, profissionais
          e empresas em Angola.
        </p>
      </section>

      <section className={styles.aboutValues}>
        <article>
          <span>01</span>
          <h3>A nossa missão</h3>
          <p>
            Facilitar o acesso à tecnologia e às soluções
            digitais, contribuindo para a produtividade
            e o crescimento dos nossos clientes.
          </p>
        </article>

        <article>
          <span>02</span>
          <h3>A nossa visão</h3>
          <p>
            Ser uma referência em tecnologia e soluções
            informáticas em Angola, reconhecida pela
            qualidade, confiança e inovação.
          </p>
        </article>

        <article>
          <span>03</span>
          <h3>Os nossos valores</h3>
          <p>
            Compromisso, transparência, inovação,
            responsabilidade e foco na satisfação
            dos nossos clientes.
          </p>
        </article>
      </section>
    </div>
  );
}
