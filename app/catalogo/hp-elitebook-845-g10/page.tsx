
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const specifications = [
  { label: "Marca", value: "HP" },
  { label: "Modelo", value: "EliteBook 845 G10" },
  { label: "Processador", value: "AMD Ryzen 5 Pro 7545U" },
  { label: "Memória RAM", value: "16 GB" },
  { label: "Armazenamento", value: "512 GB SSD" },
  { label: "Sistema operativo", value: "Windows 11 Pro" },
  { label: "Ecrã", value: "14 polegadas" },
];

export default function ProductPage() {
  return (
    <main className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/">Início</Link>
        <span>/</span>
        <Link href="/catalogo">Catálogo</Link>
        <span>/</span>
        <span>HP EliteBook 845 G10</span>
      </div>

      <section className={styles.productDetail}>
        <div className={styles.productImage}>
          <Image
            src="/produtos/hp-elitebook-845-g10.webp"
            alt="Portátil HP EliteBook 845 G10"
            width={700}
            height={500}
            priority
            sizes="(max-width: 800px) 100vw, 55vw"
          />
        </div>

        <div className={styles.productInfo}>
          <span className={styles.sectionLabel}>
            PORTÁTIL PROFISSIONAL
          </span>

          <h1>HP EliteBook 845 G10</h1>

          <p className={styles.description}>
            Um portátil profissional concebido para produtividade,
            desempenho e utilização empresarial.
          </p>

          <div className={styles.price}>650.000 Kz</div>

          <div className={styles.availability}>
            <span className={styles.availabilityDot}></span>
            Disponível sob encomenda
          </div>

          <p className={styles.payment}>
            Possibilidade de pagamento faseado. Consulte as condições
            antes de efectuar a encomenda.
          </p>

          <a
            className={styles.contactButton}
            href="https://wa.me/244931188804?text=Bom%20dia.%20Gostaria%20de%20obter%20mais%20informacoes%20sobre%20o%20HP%20EliteBook%20845%20G10."
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar pelo WhatsApp
          </a>

          <Link href="/catalogo" className={styles.backLink}>
            Voltar ao catálogo
          </Link>
        </div>
      </section>

      <section className={styles.specifications}>
        <h2>Características técnicas</h2>

        <p>
          Conhece as principais especificações deste equipamento.
        </p>

        <div className={styles.specificationsList}>
          {specifications.map((specification) => (
            <div
              className={styles.specificationRow}
              key={specification.label}
            >
              <span>{specification.label}</span>
              <strong>{specification.value}</strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
