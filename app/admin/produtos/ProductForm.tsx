"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type ProductData = {
  id: number;
  name: string;
  slug: string;
  reference: string;
  category: string;
  brand: string;
  description: string;
  price: number | null;
  availability: string;
  initials: string;
  image: string | null;
  images?: string[] | null;
  featured: boolean;
  specifications:
    | {
        label: string;
        value: string;
      }[]
    | null;
};

type ProductFormProps = {
  product?: ProductData;
};

export default function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    reference: product?.reference ?? "",
    category: product?.category ?? "",
    brand: product?.brand ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    availability: product?.availability ?? "Sob encomenda",
    initials: product?.initials ?? "",
    image: product?.image ?? "",
    images: product?.images ?? [],
    featured: product?.featured ?? false,
    specifications:
      product?.specifications
        ?.map((spec) => `${spec.label}: ${spec.value}`)
        .join("\n") ?? "",
  });

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value, type } = event.target;

    const newValue =
      type === "checkbox" ? (event.target as HTMLInputElement).checked : value;

    setFormData((current) => {
      const updated = {
        ...current,
        [name]: newValue,
      };

      if (name === "name") {
        updated.slug = value
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }

      return updated;
    });
  }

  async function handleImageUpload(files: FileList | null) {
    if (!files || files.length === 0) return;

    setUploading(true);
    setError("");

    try {
      const uploadedUrls: string[] = [];

      for (const file of Array.from(files)) {
        const uploadData = new FormData();
        uploadData.append("file", file);

        const response = await fetch("/api/admin/products/upload", {
          method: "POST",
          body: uploadData,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || `Não foi possível carregar ${file.name}.`,
          );
        }

        uploadedUrls.push(result.imageUrl);
      }

      setFormData((current) => {
        const images = [...current.images, ...uploadedUrls];

        return {
          ...current,
          images,
          image: current.image || images[0],
        };
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao carregar as imagens.",
      );
    } finally {
      setUploading(false);
    }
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

      const response = await fetch(
        product ? `/api/admin/products/${product.id}` : "/api/admin/products",
        {
          method: product ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            price: formData.price === "" ? null : Number(formData.price),
            specifications,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Não foi possível guardar o produto.");
      }

      setIsOpen(false);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ocorreu um erro inesperado.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={product ? "" : "mt-8"}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-lg border border-transparent bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        {isOpen
          ? "Fechar formulário"
          : product
            ? "Editar produto"
            : "+ Novo produto"}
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
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Slug *</label>
            <input
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Categoria *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            >
              <option value="">Selecciona uma categoria</option>
              <option value="Computadores">Computadores</option>
              <option value="Smartphones">Smartphones</option>
              <option value="Acessórios">Acessórios</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Marca *</label>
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
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm text-slate-300">
                  Fotografia do produto
                </label>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(event) => {
                    handleImageUpload(event.target.files);
                    event.target.value = "";
                  }}
                  disabled={uploading}
                  className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
                />

                {uploading && (
                  <p className="mt-2 text-sm text-blue-400">
                    A carregar imagem...
                  </p>
                )}

                {formData.images.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                    {formData.images.map((imageUrl, index) => (
                      <div
                        key={`${imageUrl}-${index}`}
                        className="overflow-hidden rounded-lg border border-[#263449]"
                      >
                        <img
                          src={imageUrl}
                          alt={`Imagem ${index + 1} do produto`}
                          className="h-32 w-full object-contain bg-white"
                        />

                        <div className="flex flex-col gap-2 p-2">
                          <p className="text-center text-xs text-slate-300">
                            {formData.image === imageUrl
                              ? "Imagem principal"
                              : `Imagem ${index + 1}`}
                          </p>

                          {formData.image !== imageUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                setFormData((current) => ({
                                  ...current,
                                  image: imageUrl,
                                }))
                              }
                              className="w-full rounded-md bg-blue-600 px-2 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                            >
                              Definir principal
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              setFormData((current) => {
                                const images = current.images.filter(
                                  (_, i) => i !== index,
                                );

                                return {
                                  ...current,
                                  images,
                                  image:
                                    current.image === imageUrl
                                      ? (images[0] ?? "")
                                      : current.image,
                                };
                              });
                            }}
                            className="w-full rounded-md border border-red-500 px-2 py-2 text-xs text-red-400 hover:bg-red-500/10"
                          >
                            Remover
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </label>
            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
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
              placeholder={
                "Processador: AMD Ryzen 5\nMemória RAM: 16 GB\nArmazenamento: 512 GB SSD"
              }
              className="w-full rounded-lg border border-[#263449] bg-[#080d18] p-3 text-white"
            />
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
            <p className="text-sm text-red-400 md:col-span-2">{error}</p>
          )}

          <div className="flex gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading
                ? "A guardar..."
                : product
                  ? "Guardar alterações"
                  : "Guardar produto"}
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
