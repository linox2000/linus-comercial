"use client";

import { useState } from "react";
import ProductCard from "../components/product-card/ProductCard";
import { categories, type Product } from "@/lib/products/types";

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
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "Todos" || product.category === selectedCategory;

    const matchesSearch = `${product.name} ${product.brand}`
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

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
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? "filter-button active"
                  : "filter-button"
              }
            >
              {category}
            </button>
          ))}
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
