
import Link from "next/link";
import Image from "next/image";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  name: string;
  brand: string;
  description: string;
  price: number | null;
  availability: string;
  featured: boolean;
  initials: string;
  href?: string;
  image?: string;
};

export default function ProductCard({
  name,
  brand,
  description,
  price,
  availability,
  featured,
  initials,
  href,
  image
}: ProductCardProps) {
  const formattedPrice =
    price === null
      ? "Preço sob consulta"
      : `${price.toLocaleString("pt-PT")} Kz`;

  const whatsappLink = `https://wa.me/244931188804?text=${encodeURIComponent(
    `Bom dia. Gostaria de obter informações sobre ${name}.`
  )}`;

  return (
    <article className={styles.productCard}>
    <div
  className={
    image
      ? `${styles.productImage} ${styles.productImageWithPhoto}`
      : styles.productImage
  }
>
  {image ? (
    <Image
      src={image}
      alt={name}
      fill
      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
      className={styles.productPhoto}
    />
  ) : (
    <span className={styles.productInitials}>{initials}</span>
  )}

  {featured && (
    <span className={styles.featuredBadge}>
      Destaque
    </span>
  )}
</div>

      <div className={styles.productInformation}>
        <span className={styles.productBrand}>{brand}</span>

        <h2>{name}</h2>

        <p className={styles.productDescription}>
          {description}
        </p>

        <div className={styles.productAvailability}>
          <span className={styles.availabilityDot}></span>
          {availability}
        </div>

        <div className={styles.productBottom}>
          <strong>{formattedPrice}</strong>

          {href ? (
            <Link href={href} className={styles.productButton}>
              Ver detalhes
            </Link>
          ) : (
            <a
              href={whatsappLink}
              className={styles.productButton}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
