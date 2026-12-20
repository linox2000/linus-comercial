
const categories = [
  {
    number: "01",
    name: "Computadores",
    description: "Portáteis e equipamentos profissionais.",
    href: "/catalogo",
  },
  {
    number: "02",
    name: "Smartphones",
    description: "Tecnologia e desempenho para o teu dia.",
    href: "/smartphones",
  },
  {
    number: "03",
    name: "Acessórios",
    description: "Tudo para complementar os teus equipamentos.",
    href: "/acessorios",
  },
  {
    number: "04",
    name: "Soluções empresariais",
    description: "Tecnologia para empresas que querem crescer.",
    href: "/empresas",
  },
];

export default function Home() {
  return (
    <div className="homepage">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            TECNOLOGIA · INOVAÇÃO · CONFIANÇA
          </span>

          <h1>
            A tecnologia certa
            <br />
            para o teu <span>próximo nível.</span>
          </h1>

          <p>
            Equipamentos tecnológicos e soluções digitais
            para profissionais, empreendedores e empresas
            em Angola.
          </p>

          <div className="hero-buttons">
            <a href="/catalogo" className="btn-primary">
              Explorar equipamentos →
            </a>

            <a href="/empresas" className="btn-secondary">
              Soluções para empresas
            </a>
          </div>

          <div className="hero-benefits">
            <span>✓ Equipamentos seleccionados</span>
            <span>✓ Pagamento faseado</span>
            <span>✓ Suporte técnico</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="device-card">
            <div className="device-screen">
              <div className="screen-logo">L</div>
              <div className="screen-text">
                <span>LINUS</span>
                <strong>TECHNOLOGY</strong>
              </div>
            </div>
            <div className="device-base"></div>
          </div>

          <div className="floating-tag tag-one">
            PERFORMANCE
          </div>

          <div className="floating-tag tag-two">
            INNOVATION
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section">
        <div className="section-heading">
          <div>
            <span className="section-label">O QUE PROCURAS?</span>
            <h2>Explora as nossas categorias</h2>
          </div>

          <a href="/catalogo" className="text-link">
            Ver catálogo →
          </a>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              href={category.href}
              className="category-card"
              key={category.number}
            >
              <span className="category-number">
                {category.number}
              </span>

              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* BUSINESS CTA */}
      <section className="business-section">
        <div>
          <span className="section-label">
            LINUS PARA EMPRESAS
          </span>

          <h2>
            A tua empresa merece
            <br />
            tecnologia à altura.
          </h2>

          <p>
            Moderniza os computadores da tua equipa com
            pagamento faseado e suporte técnico.
          </p>

          <a href="/empresas" className="btn-primary">
            Solicitar orçamento →
          </a>
        </div>

        <div className="business-highlight">
          <span>TECNOLOGIA PARA NEGÓCIOS</span>
          <strong>B2B</strong>
          <small>Equipamentos · Suporte · Consultoria</small>
        </div>
      </section>

    </div>
  );
}
