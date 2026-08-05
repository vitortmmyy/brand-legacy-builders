import { z } from "zod";

export const contactSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(200),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\d{2}\s\d{4,5}-\d{4}$/, "Use o formato 11 91234-5678"),
  esporte: z.string().trim().min(2, "Informe seu esporte").max(100),
  objetivo: z.string().trim().min(2, "Informe seu objetivo").max(200),
  mensagem: z.string().trim().min(10, "Escreva uma mensagem").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function formatWhatsapp(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  if (rest.length <= 4) return `${ddd} ${rest}`;
  if (rest.length <= 8) return `${ddd} ${rest.slice(0, 4)}-${rest.slice(4)}`;
  return `${ddd} ${rest.slice(0, 5)}-${rest.slice(5)}`;
}
