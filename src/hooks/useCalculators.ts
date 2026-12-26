"use client";
import { create } from "zustand";
import { getSharedData, ALL_STORAGE_KEYS } from "@/utils/localData";
import {
  CalculatorItem,
  ZakatDetailedTotals,
  NetWorthDetailedTotals,
  FinancialHealthPlanTotals,
  HajjTotals,
  FinancialHealthScoreResult,
} from "@/types/calculator";

interface CalculatorState {
  storage: Record<string, CalculatorItem[]>;
  setData: (key: string, value: CalculatorItem[]) => void;
  refreshData: () => void;
}

export const useCalculatorStore = create<CalculatorState>((set) => {
  const initialStorage: Record<string, CalculatorItem[]> = {};
  if (typeof window !== "undefined") {
    ALL_STORAGE_KEYS.forEach((key) => {
      initialStorage[key] = getSharedData(key);
    });
  }

  return {
    storage: initialStorage,
    setData: (key, value) => {
      if (typeof window !== "undefined") {
        localStorage.setItem(key, JSON.stringify(value));
      }
      set((state) => ({
        storage: { ...state.storage, [key]: value },
      }));
    },
    refreshData: () => {
      if (typeof window !== "undefined") {
        const refreshed: Record<string, CalculatorItem[]> = {};
        ALL_STORAGE_KEYS.forEach((key) => {
          refreshed[key] = getSharedData(key);
        });
        set({ storage: refreshed });
      }
    },
  };
});

// Selector hooks for specific data
export const useCashInHand = () =>
  useCalculatorStore((state) => state.storage.cashInHand || []);
export const useCashInBank = () =>
  useCalculatorStore((state) => state.storage.cashInBank || []);
export const useDeposits = () =>
  useCalculatorStore((state) => state.storage.deposits || []);
export const useLoans = () =>
  useCalculatorStore((state) => state.storage.loans || []);
export const useShares = () =>
  useCalculatorStore((state) => state.storage.shares || []);
export const usePensions = () =>
  useCalculatorStore((state) => state.storage.pensions || []);
export const useMutualFunds = () =>
  useCalculatorStore((state) => state.storage.mutualFunds || []);
export const useOtherInvestments = () =>
  useCalculatorStore((state) => state.storage.otherInvestments || []);
export const useRealEstate = () =>
  useCalculatorStore((state) => state.storage.realEstateProperties || []);
export const useAssets = () =>
  useCalculatorStore((state) => state.storage.assets || []);
export const useTradeInventory = () =>
  useCalculatorStore((state) => state.storage.tradeInventory || []);
export const useOtherAssets = () =>
  useCalculatorStore((state) => state.storage.otherAssets || []);
export const useVehicles = () =>
  useCalculatorStore((state) => state.storage.vehicles || []);
export const useFurnishings = () =>
  useCalculatorStore((state) => state.storage.furnishings || []);
export const useMortgage = () =>
  useCalculatorStore((state) => state.storage.mortgage || []);
export const useBorrowedMoney = () =>
  useCalculatorStore((state) => state.storage.borrowedMoney || []);
export const useGoodsBoughtOnCredit = () =>
  useCalculatorStore((state) => state.storage.goodsBoughtOnCredit || []);
export const useTaxesDue = () =>
  useCalculatorStore((state) => state.storage.taxesDue || []);
export const useOtherBills = () =>
  useCalculatorStore((state) => state.storage.otherBills || []);
export const useRentDue = () =>
  useCalculatorStore((state) => state.storage.rentDue || []);

export const useTotals = () => {
  const storage = useCalculatorStore((state) => state.storage);

  const getSum = (key: string) => {
    // Check both potential keys (with and without netWorth_ prefix)
    const data = storage[key] || [];
    const nwData = storage[`netWorth_${key}`] || [];

    const sumData = (d: CalculatorItem[]) =>
      d.reduce(
        (total: number, item: CalculatorItem) =>
          total +
          parseFloat(item.amount || item.value || item.liabilityValue || "0"),
        0
      );

    return sumData(data) + sumData(nwData);
  };

  const assetKeys = [
    "cashInHand",
    "cashInBank",
    "deposits",
    "loans",
    "shares",
    "pensions",
    "mutualFunds",
    "otherInvestments",
    "realEstateProperties",
    "assets",
    "tradeInventory",
    "otherAssets",
    "vehicles",
    "furnishings",
  ];
  const liabilityKeys = [
    "mortgage",
    "borrowedMoney",
    "goodsBoughtOnCredit",
    "taxesDue",
    "otherBills",
    "rentDue",
  ];

  const totalAssets = assetKeys.reduce((sum, key) => sum + getSum(key), 0);
  const totalLiabilities = liabilityKeys.reduce(
    (sum, key) => sum + getSum(key),
    0
  );
  const netWorth = totalAssets - totalLiabilities;

  let classification = "Neutral Networth";
  if (netWorth > 0) classification = "Positive Networth";
  else if (netWorth < 0) classification = "Negative Networth";

  return { totalAssets, totalLiabilities, netWorth, classification };
};

export const useZakatDetailedTotals = (): ZakatDetailedTotals => {
  const storage = useCalculatorStore((state) => state.storage);
  const getSum = (key: string) => {
    const data = storage[key] || [];
    return data.reduce(
      (total: number, item: CalculatorItem) =>
        total +
        parseFloat(item.amount || item.value || item.liabilityValue || "0"),
      0
    );
  };

  return {
    cashInHand: getSum("cashInHand"),
    cashInBank: getSum("cashInBank"),
    deposits: getSum("deposits"),
    loans: getSum("loans"),
    shares: getSum("shares"),
    pensions: getSum("pensions"),
    mutualFunds: getSum("mutualFunds"),
    otherInvestments: getSum("otherInvestments"),
    realEstate: getSum("realEstateProperties"),
    goldAndSilver: getSum("assets"),
    tradeInventory: getSum("tradeInventory"),
    otherAssets: getSum("otherAssets"),
    borrowedMoney: getSum("borrowedMoney"),
    goodsBoughtOnCredit: getSum("goodsBoughtOnCredit"),
    taxesDue: getSum("taxesDue"),
    rentDue: getSum("rentDue"),
    otherBills: getSum("otherBills"),
  };
};

export const useZakatTotals = (nisab: number) => {
  const detailed = useZakatDetailedTotals();

  const totalAssets =
    detailed.cashInHand +
    detailed.cashInBank +
    detailed.deposits +
    detailed.loans +
    detailed.shares +
    detailed.pensions +
    detailed.mutualFunds +
    detailed.otherInvestments +
    detailed.realEstate +
    detailed.goldAndSilver +
    detailed.tradeInventory +
    detailed.otherAssets;

  const totalLiabilities =
    detailed.borrowedMoney +
    detailed.goodsBoughtOnCredit +
    detailed.taxesDue +
    detailed.rentDue +
    detailed.otherBills;

  const netWorth = totalAssets - totalLiabilities;
  const zakatDue = netWorth >= nisab ? netWorth * 0.025 : 0;

  return { totalAssets, totalLiabilities, netWorth, zakatDue };
};

export const useNetWorthDetailedTotals = (): NetWorthDetailedTotals => {
  const storage = useCalculatorStore((state) => state.storage);
  const getSum = (key: string) => {
    // Check both potential keys (with and without netWorth_ prefix)
    const data = storage[key] || [];
    const nwData = storage[`netWorth_${key}`] || [];

    const sumData = (d: CalculatorItem[]) =>
      d.reduce(
        (total: number, item: CalculatorItem) =>
          total +
          parseFloat(item.amount || item.value || item.liabilityValue || "0"),
        0
      );

    return sumData(data) + sumData(nwData);
  };

  return {
    cash: {
      cashInHand: getSum("cashInHand"),
      cashInBank: getSum("cashInBank"),
      deposits: getSum("deposits") + getSum("futureDeposits"),
      loans: getSum("loans") + getSum("loansGiven"),
    },
    assets: {
      vehicles: getSum("vehicles"),
      furnishings: getSum("furnishings"),
      jewelry: getSum("assets"),
      tradeInventory: getSum("tradeInventory"),
      otherAssets: getSum("otherAssets"),
    },
    investments: {
      shares: getSum("shares"),
      pensions: getSum("pensions"),
      mutualFunds: getSum("mutualFunds"),
      otherInvestments: getSum("otherInvestments"),
      realEstate: getSum("realEstateProperties"),
    },
    liabilities: {
      mortgage: getSum("mortgage"),
      borrowedMoney: getSum("borrowedMoney"),
      goodsBoughtOnCredit: getSum("goodsBoughtOnCredit"),
      taxesDue: getSum("taxesDue"),
      rentDue: getSum("rentDue"),
      otherBills: getSum("otherBills"),
    },
  };
};

export const useFinancialHealthPlanTotals = (): FinancialHealthPlanTotals => {
  const storage = useCalculatorStore((state) => state.storage);
  const data = (storage.financial_health_plan_data?.[0] as any) || {};

  const getNum = (key: string) => parseFloat(data[key] || "0") || 0;

  // Calculate total income from all actual income fields
  const income = {
    wages: getNum("wagesActual"),
    fixedReturn: getNum("fixedReturnActual"),
    investmentIncome: getNum("investmentIncomeActual"),
    otherIncome: getNum("otherIncomeActual"),
    total: 0,
  };
  income.total = income.wages + income.fixedReturn + income.investmentIncome + income.otherIncome;

  // Calculate total expenses from all actual expense fields
  const expenses = {
    housing: getNum("housingMortgageActual") + getNum("housingRepairsActual"),
    utilities: getNum("utilitiesActual"),
    food: getNum("foodActual"),
    family: getNum("familyActual"),
    health: getNum("healthActual"),
    transport: getNum("transportActual"),
    debts: getNum("debtsActual"),
    fun: getNum("funActual"),
    others: getNum("othersActual"),
    total: 0,
  };

  expenses.total =
    expenses.housing +
    expenses.utilities +
    expenses.food +
    expenses.family +
    expenses.health +
    expenses.transport +
    expenses.debts +
    expenses.fun +
    expenses.others;

  // Fallback to aggregate field if no details provided
  // if (expenses.total === 0 && data.monthlyExpenses) {
  //   expenses.total = getNum("monthlyExpenses");
  // }

  const potentialSavings = income.total - expenses.total;

  return { income, expenses, potentialSavings };
};

export const useFinancialHealthScore = (): FinancialHealthScoreResult => {
  const { income, expenses } = useFinancialHealthPlanTotals();

  const monthly_income = income.total;
  const monthly_expenses = expenses.total;
  const monthly_debt_payments = expenses.debts;
  const potential_savings = monthly_income - monthly_expenses;

  const savings_rate =
    monthly_income > 0 ? potential_savings / monthly_income : 0;

  const expense_ratio =
    monthly_income > 0 ? monthly_expenses / monthly_income : 1;

  const debt_service_ratio =
    monthly_income > 0 ? monthly_debt_payments / monthly_income : 0;

  // ===============================
  // A. Savings Score
  // ===============================
  let savings_score = 0;
  if (savings_rate >= 0.2) savings_score = 3;
  else if (savings_rate >= 0.1) savings_score = 2;
  else if (savings_rate > 0) savings_score = 1;

  // ===============================
  // B. Expense Control Score
  // ===============================
  let expense_score = 0;
  if (expense_ratio <= 0.7) expense_score = 3;
  else if (expense_ratio <= 0.9) expense_score = 2;
  else if (expense_ratio <= 1) expense_score = 1;

  // ===============================
  // C. Debt Management Score
  // ===============================
  let debt_score = 0;
  if (monthly_income > 0) {
    if (debt_service_ratio <= 0.15) debt_score = 3;
    else if (debt_service_ratio <= 0.25) debt_score = 2;
    else if (debt_service_ratio <= 0.35) debt_score = 1;
  }

  // ===============================
  // D. Cash Flow Score
  // ===============================
  let cashflow_score = 0;
  if (potential_savings > 0) cashflow_score = 3;
  else if (potential_savings === 0) cashflow_score = 1;

  // ===============================
  // Total Score
  // ===============================
  const user_score =
    savings_score + expense_score + debt_score + cashflow_score;

  // ===============================
  // Financial Health Classification
  // ===============================
  let financial_health: "Good" | "Fair" | "Poor" = "Poor";

  if (user_score >= 10) financial_health = "Good";
  else if (user_score >= 6) financial_health = "Fair";
  else financial_health = "Poor";

  // ===============================
  // Recommendations
  // ===============================
  const doing_well: string[] = [];

  if (savings_score >= 2) {
    doing_well.push("You maintain a healthy savings habit.");
  }

  if (expense_score >= 2) {
    doing_well.push(
      "Your spending is relatively controlled compared to your income."
    );
  }

  if (debt_score >= 2) {
    doing_well.push(
      "Your debt obligations are well managed relative to your income."
    );
  }

  if (cashflow_score >= 2) {
    doing_well.push("You are generating positive monthly cash flow.");
  }

  if (doing_well.length === 0 && monthly_income > 0) {
    doing_well.push(
      "You have an income source, but your current financial structure needs improvement."
    );
  }

  const improve: string[] = [];

  if (savings_score < 2) {
    improve.push("Increase your savings rate to at least 10–20% of income.");
  }

  if (expense_score < 2) {
    improve.push(
      "Reduce monthly expenses to align better with your available income."
    );
  }

  if (debt_score < 2) {
    improve.push(
      "Lower your debt servicing burden to improve financial flexibility."
    );
  }

  if (cashflow_score < 2) {
    improve.push(
      "Focus on generating positive monthly cash flow by increasing income or reducing expenses."
    );
  }

  const stop_doing: string[] = [];

  if (monthly_expenses > monthly_income && monthly_income > 0) {
    stop_doing.push("Stop spending more than you earn.");
  }

  if (savings_rate <= 0) {
    stop_doing.push("Stop neglecting savings completely.");
  }

  if (debt_service_ratio > 0.35) {
    stop_doing.push(
      "Stop accumulating additional debt until current obligations are under control."
    );
  }

  // ===============================
  // Return Result
  // ===============================
  return {
    financial_health,
    score: user_score,
    doing_well,
    improve,
    stop_doing,
  };
};

export const useHajjTotals = (): HajjTotals => {
  const storage = useCalculatorStore((state) => state.storage);
  const data = storage.hajj_data?.[0] || {};

  return {
    package: data.package || "Not Selected",
    cost: Number(data.cost) || 0,
    targetYear: data.targetYear || "",
    monthlyContribution: Number(data.monthlyContribution) || 0,
    duration: Number(data.duration) || 0,
    expectedReturn: Number(data.expectedReturn) || 0,
    totalAtJourney: Number(data.totalAtJourney) || 0,
  };
};

export const useHajjSavingsCalculation = () => {
  const storage = useCalculatorStore((state) => state.storage);
  const data = storage.hajj_data?.[0] || {};

  const initialHajjCost = parseFloat(data.cost) || 8500000;
  const monthlySavings = parseFloat(data.monthlyContribution) || 0;

  let totalSavings = 0;
  let currentHajjCost = initialHajjCost;
  let monthsElapsed = 0;

  // Start Date handling
  const startDateStr = data.startDate;
  const startDate = startDateStr ? new Date(startDateStr) : new Date();

  if (monthlySavings > 0) {
    while (totalSavings < currentHajjCost && monthsElapsed < 600) {
      // Cap at 50 years to prevent infinite loop
      totalSavings += monthlySavings;
      monthsElapsed += 1;

      // Apply 1% yearly increase (every 12 months)
      if (monthsElapsed % 12 === 0) {
        currentHajjCost *= 1.01; // 👈 1% increase
      }
    }
  }

  const withdrawalDate = new Date(startDate);
  withdrawalDate.setMonth(withdrawalDate.getMonth() + monthsElapsed);

  return {
    yearsRequired: (monthsElapsed / 12).toFixed(1),
    finalHajjCost: currentHajjCost,
    totalSavings,
    monthsElapsed,
    expectedWithdrawalDate: withdrawalDate,
    oneYearContribution: monthlySavings * 12,
  };
};
