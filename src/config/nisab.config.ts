import { NISAB, NISAB_DATE, NISAB_SOURCE } from "./public.config";

export const nisabConfig = {
  value: NISAB,
  date: NISAB_DATE,
  source: NISAB_SOURCE,
} as const;
