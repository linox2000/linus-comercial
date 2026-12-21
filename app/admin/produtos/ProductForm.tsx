
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function ProductForm() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    reference: "",
    category: "",
    brand: "",
    description: "",
    price: "",
    availability: "Sob encomenda",
    initials: "",
    image: "",
    featured: false,
    specifications: "",
  });

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value, type } = event.target;

    setFormData((current) => ({
      ...current,
      [name]:
        type === "checkbox"
          ? (event.target as HTMLInputElement).checked
          : value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const specifications = formData.specifications
        .split("\n")
        .filter((line) => line.includes(":"))
        .map((line) => {
          const [label, ...value] = line.split(":");

          return {
            label: label.trim(),
            value: value.join(":").trim(),
          };
        });

      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: formData.price === "" ? null : Number(formData.price),
          specifications,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Não foi possível guardar o produto.");
      }

      setFormData({
        name: "",
        slug: "",
        reference: "",
        category: "",
        brand: "",
        description: "",
        price: "",
        availability: "Sob encomenda",
        initials: "",
        image: "",
        featured: false,
        specifications: "",
      });

      setIsOpen(false);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocorreu um erro inesperado."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-8">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        {isOpen ? "Fechar formulário" : "+ Novo produto"}
      </button>

      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid grid-cols-1 gap-5 rounded-xl border border-[#263449] bg-[#111827] p-6 md:grid-cols-2"
        >
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Nome do produto *
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Referência *
            </label>
            <input
              name="reference"
              value={formData.reference}
              onChange={handleChange}
              required
              placeholder="LIN-HP-005"
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Slug *
            </label>
            <input
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              placeholder="nome-do-produto"
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Categoria *
            </label>
            <input
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              placeholder="Computadores"
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Marca *
            </label>
            <input
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Preço (Kz)
            </label>
            <input
              name="price"
              type="number"
              min="0"
              value={formData.price}
              onChange={handleChange}
              placeholder="650000"
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Disponibilidade
            </label>
            <select
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            >
              <option>Sob encomenda</option>
              <option>Disponível</option>
              <option>Sob consulta</option>
              <option>Indisponível</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Iniciais *
            </label>
            <input
              name="initials"
              value={formData.initials}
              onChange={handleChange}
              required
              placeholder="HP"
              maxLength={5}
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-slate-300">
              Descrição *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-slate-300">
              Caminho da imagem
            </label>
            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="/produtos/nome-do-produto.webp"
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-slate-300">
              Especificações técnicas
            </label>
            <textarea
              name="specifications"
              value={formData.specifications}
              onChange={handleChange}
              rows={5}
              placeholder={"Processador: AMD Ryzen 5\nMemória RAM: 16 GB\nArmazenamento: 512 GB SSD"}
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
            <p className="mt-2 text-xs text-slate-400">
              Escreve uma especificação por linha, no formato: Nome: Valor.
            </p>
          </div>

          <label className="flex items-center gap-3 text-sm text-slate-300 md:col-span-2">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="h-4 w-4"
            />
            Produto em destaque
          </label>

          {error && (
            <p className="text-sm text-red-400 md:col-span-2">
              {error}
            </p>
          )}

          <div className="flex gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "A guardar..." : "Guardar produto"}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg border border-[#263449] px-5 py-3 text-slate-300 hover:bg-[#1b2638]"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
