import Link from "next/link";
import styles from "./home.module.css";

const categories = [
  {
    number: "01",
    name: "Computadores",
    description: "Portáteis e equipamentos profissionais.",
    href: "/catalogo",
    image: "/images/categoria-computadores.webp",
  },
  {
    number: "02",
    name: "Smartphones",
    description: "Tecnologia e desempenho para o teu dia.",
    href: "/smartphones",
    image: "/images/categoria-smartphones.webp",
  },
  {
    number: "03",
    name: "Acessórios",
    description: "Tudo para complementar os teus equipamentos.",
    href: "/acessorios",
    image: "/images/categoria-acessorios.webp",
  },
  {
    number: "04",
    name: "Soluções empresariais",
    description: "Tecnologia para empresas que querem crescer.",
    href: "/empresas",
    image: "/images/categoria-empresas.webp",
  },
];

export default function Home() {
  return (
    <div className={styles.homepage}>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>
            TECNOLOGIA · INOVAÇÃO · CONFIANÇA
          </span>

          <h1>
            A tecnologia certa
            <br />
            para o teu <span>próximo nível.</span>
          </h1>

          <p>
            Equipamentos tecnológicos e soluções digitais para profissionais,
            empreendedores e empresas em Angola.
          </p>

          <div className={styles.heroButtons}>
            <Link href="/catalogo" className={styles.primaryButton}>
              Explorar equipamentos →
            </Link>

            <Link href="/empresas" className={styles.secondaryButton}>
              Soluções para empresas
            </Link>
          </div>

          <div className={styles.heroBenefits}>
            <span>Equipamentos seleccionados</span>
            <span>Pagamento faseado</span>
            <span>Suporte técnico</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className={styles.categoriesSection}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionLabel}>O QUE PROCURAS?</span>
            <h2>Explora as nossas categorias</h2>
          </div>

          <Link href="/catalogo" className={styles.textLink}>
            Ver catálogo →
          </Link>
        </div>

        <div className={styles.categoryGrid}>
          {categories.map((category) => (
            <Link
              href={category.href}
              className={styles.categoryCard}
              key={category.number}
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
      url("${category.image}")
    `,
              }}
            >
              <span className={styles.categoryNumber}>{category.number}</span>

              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              <span className={styles.categoryArrow}>↗</span>
            </Link>
          ))}
        </div>
      </section>

      {/* BUSINESS CTA */}
      <section className={styles.businessSection}>
        <div className={styles.businessContent}>
          <span className={styles.sectionLabel}>LINUS PARA EMPRESAS</span>

          <h2>
            A tua empresa merece
            <br />
            tecnologia à altura.
          </h2>

          <p>
            Moderniza os computadores da tua equipa com pagamento faseado e
            suporte técnico.
          </p>

          <Link href="/empresas" className={styles.primaryButton}>
            Solicitar orçamento →
          </Link>
        </div>

        <div className={styles.businessHighlight}>
          <span>TECNOLOGIA PARA NEGÓCIOS</span>
          <strong>B2B</strong>
          <small>Equipamentos · Suporte · Consultoria</small>
        </div>
      </section>
    </div>
  );
}
