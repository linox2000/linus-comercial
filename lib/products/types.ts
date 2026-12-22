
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
  images?: string[];
  reference: string;
  specifications?: {
    label: string;
    value: string;
  }[];
};

export const categories = [
  "Todos",
  "Computadores",
  "Smartphones",
  "Acessórios",
];
