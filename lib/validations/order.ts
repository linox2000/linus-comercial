
import { z } from "zod";

export const orderSchema = z.object({
  name: z.string().trim().min(2, "Nome inválido"),

  phone: z.string().trim().min(9, "Telefone inválido"),

  email: z
    .string()
    .trim()
    .email("E-mail inválido")
    .or(z.literal("")),

  province: z.string().trim().min(2, "Província obrigatória"),

  municipality: z.string().trim().min(2, "Município obrigatório"),

  address: z.string().trim().optional(),

  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().min(1).max(100),
      })
    )
    .min(1, "A encomenda deve conter pelo menos um produto"),
});

export type OrderInput = z.infer<typeof orderSchema>;
