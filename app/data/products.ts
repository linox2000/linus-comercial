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
  reference: string;

  specifications?: {
    label: string;
    value: string;
  }[];
};

export const products: Product[] = [
  {
    id: 1,
    name: "HP EliteBook 845 G10",
    reference: "LIN-HP-001",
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
    specifications: [
      {
        label: "Processador",
        value: "AMD Ryzen 5 Pro 7545U",
      },
      {
        label: "Memória RAM",
        value: "16 GB",
      },
      {
        label: "Armazenamento",
        value: "512 GB SSD",
      },
      {
        label: "Sistema operativo",
        value: "Windows 11 Pro",
      },
      {
        label: "Ecrã",
        value: "14 polegadas",
      },
    ],
  },
  {
    id: 2,
    name: "Portáteis profissionais",
    reference: "LIN-PC-002",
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
    reference: "LIN-SP-003",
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
    reference: "LIN-AC-004",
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
