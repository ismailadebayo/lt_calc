import { z } from "zod";

export const envSchema = z.object({
  // Nisab
  NEXT_PUBLIC_NISAB: z.coerce.number(),
  NEXT_PUBLIC_NISAB_DATE: z.string().default("26th January 2025"),
  NEXT_PUBLIC_NISAB_SOURCE: z.string().default("Islamic Timing and Research Org."),

  // Hajj packages
  NEXT_PUBLIC_HAJJ_BASIC_PRICE: z.coerce.number().default(8500000),
  NEXT_PUBLIC_HAJJ_INTERMEDIATE_PRICE: z.coerce.number().default(10000000),
  NEXT_PUBLIC_HAJJ_PREMIUM_PRICE: z.coerce.number().default(12000000),
});

export const env = envSchema.parse(process.env);
