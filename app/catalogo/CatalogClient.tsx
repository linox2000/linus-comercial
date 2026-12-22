"use client";

import { useState } from "react";
import ProductCard from "../components/product-card/ProductCard";
import type { Product } from "@/lib/products/types";
import Link from "next/link";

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
    .includes(search.toLowerCase())
);

  return (
    <main className="catalog-page">
      <section className="catalog-heading">
        <span className="section-label">LOJA ONLINE LINUS-COMERCIAL</span>

        <h1>{title}</h1>

        <p>{description}</p>
      </section>

      <section className="catalog-controls">
        <input
          type="search"
          placeholder="Pesquisar equipamentos..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Pesquisar equipamentos"
        />

        <div className="category-filters">
          <Link href="/catalogo" className="filter-button">
            Todos
          </Link>

          <Link href="/computadores" className="filter-button">
            Computadores
          </Link>

          <Link href="/smartphones" className="filter-button">
            Smartphones
          </Link>

          <Link href="/acessorios" className="filter-button">
            Acessórios
          </Link>
        </div>
      </section>

      <section className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="empty-products">
            Não foram encontrados produtos. Experimenta outra pesquisa ou
            categoria.
          </p>
        )}
      </section>
    </main>
  );
}
