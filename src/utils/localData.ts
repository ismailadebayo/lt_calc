import { CalculatorItem } from "@/types/calculator";

export const getSharedData = (key: string): CalculatorItem[] => {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(key);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Error parsing localStorage data for key:", key, e);
    return [];
  }
};

export const getSharedTotal = (key: string) => {
  const data = getSharedData(key);
  return data.reduce((total: number, item: CalculatorItem) => 
    total + parseFloat(item.amount || item.value || item.liabilityValue || "0"), 0);
};

export const getNetWorthTotals = () => {
  const assetKeys = [
    "cashInHand", "cashInBank", "deposits", "loans",
    "shares", "pensions", "mutualFunds", "otherInvestments", "realEstateProperties",
    "assets", "tradeInventory", "otherAssets", "vehicles", "furnishings"
  ];
  const liabilityKeys = [
    "mortgage", "borrowedMoney", "goodsBoughtOnCredit", "taxesDue", "otherBills", "rentDue"
  ];

  const totalAssets = assetKeys.reduce((sum, key) => sum + getSharedTotal(key), 0);
  const totalLiabilities = liabilityKeys.reduce((sum, key) => sum + getSharedTotal(key), 0);

  const netWorth = totalAssets - totalLiabilities;

  return { totalAssets, totalLiabilities, netWorth };
};

export const ZAKAT_STORAGE_KEYS = [
  "cashInHand", "cashInBank", "deposits", "loans",
  "shares", "pensions", "mutualFunds", "otherInvestments", "realEstateProperties",
  "assets", "tradeInventory", "otherAssets",
  "borrowedMoney", "goodsBoughtOnCredit", "taxesDue", "otherBills", "rentDue"
];

export const NET_WORTH_STORAGE_KEYS = [
  ...ZAKAT_STORAGE_KEYS,
  "vehicles", "furnishings", "mortgage"
];

export const ALL_STORAGE_KEYS = [
  ...NET_WORTH_STORAGE_KEYS,
  "zakat_data", "net_worth_data", "hajj_data", "financial_health_plan_data"
];

export const clearAllCalculators = () => {
  ALL_STORAGE_KEYS.forEach(key => localStorage.removeItem(key));
};

export const getZakatTotals = (nisab: number) => {
  const { totalAssets, totalLiabilities } = getNetWorthTotals();
  const netWorth = totalAssets - totalLiabilities;
  const zakatDue = netWorth >= nisab ? netWorth * 0.025 : 0;
  return { totalAssets, totalLiabilities, netWorth, zakatDue };
};
