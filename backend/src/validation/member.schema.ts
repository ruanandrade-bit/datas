import { z } from "zod";

const BDAY_RE = /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const ADMISSION_RE = /^\d{4}-\d{2}-\d{2}$/;

export const memberInputSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(100, "Nome muito longo"),
  bday: z
    .string()
    .regex(BDAY_RE, "Aniversário deve estar no formato MM-DD")
    .nullish()
    .transform((v) => v ?? null),
  admission: z
    .string()
    .regex(ADMISSION_RE, "Admissão deve estar no formato AAAA-MM-DD")
    .refine((v) => !Number.isNaN(new Date(v).getTime()), "Data de admissão inválida")
    .nullish()
    .transform((v) => v ?? null),
});

export type MemberInput = z.infer<typeof memberInputSchema>;
