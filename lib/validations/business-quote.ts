import { z } from "zod";

export const businessQuoteSchema = z.object({
  companyName: z.string().trim().min(2, "Nome da empresa obrigatório"),

  contactName: z.string().trim().min(2, "Nome do responsável inválido"),

  email: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value),
      "Introduza um e-mail válido. Exemplo: empresa@gmail.com",
    ),

  phone: z.string().trim().min(9, "Telefone inválido"),

  equipmentType: z.string().trim().min(2, "Indique o tipo de equipamento"),

  quantity: z
    .number()
    .int("A quantidade deve ser um número inteiro")
    .min(1, "A quantidade mínima é 1")
    .max(100, "A quantidade máxima é 100"),

  budget: z.string().trim().optional(),

  description: z
    .string()
    .trim()
    .min(10, "Descreva melhor as necessidades da empresa")
    .max(2000, "A descrição não pode ultrapassar 2000 caracteres"),
});

export type BusinessQuoteInput = z.infer<typeof businessQuoteSchema>;
