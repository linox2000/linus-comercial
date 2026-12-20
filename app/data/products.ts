
export type Product = {
  id: number;
  slug: string;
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

export const products: Product[] = [
  {
    id: 1,
    name: "HP EliteBook 845 G10",
    slug: "hp-elitebook-845-g10",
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
    slug: "portateis-profissionais",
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
    slug: "smartphones-gama-alta",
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
    slug: "acessorios-tecnologicos",
    category: "Acessórios",
    brand: "Várias marcas",
    description: "Acessórios para complementar os teus equipamentos.",
    price: null,
    availability: "Sob consulta",
    featured: false,
    initials: "AC",
  },
];

export const categories = [
  "Todos",
  "Computadores",
  "Smartphones",
  "Acessórios",
];