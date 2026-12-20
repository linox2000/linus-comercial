"use client";

import { useState } from "react";
import ProductCard from "../components/product-card/ProductCard";
import { products } from "../data/products";




const categories = ["Todos", "Computadores", "Smartphones", "Acessórios"];

export default function CatalogPage() {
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

        <h1>O nosso catálogo</h1>

        <p>
          Descobre equipamentos tecnológicos e encontra a solução certa para as
          tuas necessidades.
        </p>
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
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            brand={product.brand}
            description={product.description}
            price={product.price}
            availability={product.availability}
            featured={product.featured}
            initials={product.initials}
            href={product.href}
            image={product.image}
          />
        ))}

        {filteredProducts.length === 0 && (
          <p className="no-products">Não foram encontrados produtos.</p>
        )}
      </section>
    </main>
  );
}
