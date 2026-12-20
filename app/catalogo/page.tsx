"use client";

import { useState } from "react";
import ProductCard from "../components/product-card/ProductCard";

type Product = {
  id: number;
  name: string;
  category: string;
  brand: string;
  description: string;
  price: number | null;
  availability: string;
  featured: boolean;
  initials: string;
  href?: string;
  image?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "HP EliteBook 845 G10",
    category: "Computadores",
    brand: "HP",
    description: "Ryzen 5 Pro · 16GB RAM · 512GB SSD",
    price: 650000,
    availability: "Sob encomenda",
    featured: true,
    initials: "HP",
    href: "/catalogo/hp-elitebook-845-g10",
    image: "/produtos/hp-elitebook-845-g10.webp",
  },
  {
    id: 2,
    name: "Portáteis profissionais",
    category: "Computadores",
    brand: "Várias marcas",
    description: "Equipamentos para profissionais e empresas.",
    price: null,
    availability: "Sob consulta",
    featured: false,
    initials: "PC",
  },
  {
    id: 3,
    name: "Smartphones de gama alta",
    category: "Smartphones",
    brand: "Várias marcas",
    description: "Desempenho, fotografia e produtividade.",
    price: null,
    availability: "Sob consulta",
    featured: false,
    initials: "SP",
  },
  {
    id: 4,
    name: "Acessórios tecnológicos",
    category: "Acessórios",
    brand: "Várias marcas",
    description: "Acessórios para complementar os teus equipamentos.",
    price: null,
    availability: "Sob consulta",
    featured: false,
    initials: "AC",
  },
];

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
