
"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "../components/product-card/ProductCard";
import type { Product } from "@/lib/products/types";
import styles from "./page.module.css";

interface CatalogClientProps {
  products: Product[];
  title?: string;
  description?: string;
}

export default function CatalogClient({
  products,
  title = "O nosso catálogo",
  description = "Descobre equipamentos tecnológicos e encontra a solução certa para as tuas necessidades.",
}: CatalogClientProps) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.brand}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <main className={styles.catalogPage}>
      <section className={styles.catalogHeading}>
        <span className={styles.sectionLabel}>
          LOJA ONLINE LINUS-COMERCIAL
        </span>

        <h1>{title}</h1>

        <p>{description}</p>
      </section>

      <section className={styles.catalogControls}>
        <input
          type="search"
          placeholder="Pesquisar equipamentos..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Pesquisar equipamentos"
          className={styles.searchInput}
        />

        <div className={styles.categoryFilters}>
          <Link href="/catalogo" className={styles.filterButton}>
            Todos
          </Link>

          <Link href="/computadores" className={styles.filterButton}>
            Computadores
          </Link>

          <Link href="/smartphones" className={styles.filterButton}>
            Smartphones
          </Link>

          <Link href="/acessorios" className={styles.filterButton}>
            Acessórios
          </Link>
        </div>
      </section>

      <section className={styles.productsGrid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className={styles.emptyProducts}>
            Não foram encontrados produtos. Experimenta outra pesquisa ou
            categoria.
          </p>
        )}
      </section>
    </main>
  );
}
