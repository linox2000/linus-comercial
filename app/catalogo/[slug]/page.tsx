
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  return (
    <main style={{ padding: "60px 5%", maxWidth: "1200px", margin: "0 auto" }}>
      <Link href="/catalogo">
        ← Voltar ao catálogo
      </Link>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          marginTop: "35px",
        }}
      >
        <div
          style={{
            position: "relative",
            minHeight: "400px",
            background: "#ffffff",
            borderRadius: "14px",
            padding: "25px",
          }}
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              style={{ objectFit: "contain", padding: "20px" }}
            />
          ) : (
            <div
              style={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#4338ca",
                fontSize: "70px",
                fontWeight: "bold",
              }}
            >
              {product.initials}
            </div>
          )}
        </div>

        <section>
          <p style={{ color: "#93c5fd" }}>{product.brand}</p>

          <h1 style={{ fontSize: "32px", margin: "15px 0" }}>
            {product.name}
          </h1>

          <p style={{ color: "#94a3b8", lineHeight: 1.8 }}>
            {product.description}
          </p>

          <h2 style={{ fontSize: "24px", margin: "25px 0" }}>
            {product.price === null
              ? "Preço sob consulta"
              : `${product.price.toLocaleString("pt-PT")} Kz`}
          </h2>

          <p>{product.availability}</p>

          <a
            href={`https://wa.me/244931188804?text=${encodeURIComponent(
              `Bom dia. Gostaria de obter informações sobre ${product.name}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "25px",
              padding: "14px 22px",
              borderRadius: "7px",
              background: "linear-gradient(120deg, #2563eb, #7c3aed)",
              color: "#ffffff",
              textDecoration: "none",
            }}
          >
            Consultar pelo WhatsApp
          </a>
        </section>
      </div>
    </main>
  );
}
