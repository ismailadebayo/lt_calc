import {
  HAJJ_BASIC_PRICE,
  HAJJ_INTERMEDIATE_PRICE,
  HAJJ_PREMIUM_PRICE,
} from "./public.config";

export const hajjPackages = {
  basic: {
    label: "Basic",
    price: HAJJ_BASIC_PRICE,
  },
  intermediate: {
    label: "Intermediate",
    price: HAJJ_INTERMEDIATE_PRICE,
  },
  premium: {
    label: "Premium",
    price: HAJJ_PREMIUM_PRICE,
  },
} as const;
