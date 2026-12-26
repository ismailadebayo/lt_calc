import { z } from "zod";

// Base Item Schema
export const calculatorItemSchema = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  amount: z.string().optional(),
  value: z.string().optional(),
  liabilityValue: z.string().optional(),
});

export type CalculatorItem = z.infer<typeof calculatorItemSchema>;

// Input Schemas for Each Calculator Type
export const zakatCalculationInputSchema = z.object({
  nisab: z.number().positive(),
  cashInHand: z.array(calculatorItemSchema).default([]),
  cashInBank: z.array(calculatorItemSchema).default([]),
  deposits: z.array(calculatorItemSchema).default([]),
  loans: z.array(calculatorItemSchema).default([]),
  shares: z.array(calculatorItemSchema).default([]),
  pensions: z.array(calculatorItemSchema).default([]),
  mutualFunds: z.array(calculatorItemSchema).default([]),
  otherInvestments: z.array(calculatorItemSchema).default([]),
  realEstateProperties: z.array(calculatorItemSchema).default([]),
  assets: z.array(calculatorItemSchema).default([]),
  tradeInventory: z.array(calculatorItemSchema).default([]),
  otherAssets: z.array(calculatorItemSchema).default([]),
  borrowedMoney: z.array(calculatorItemSchema).default([]),
  goodsBoughtOnCredit: z.array(calculatorItemSchema).default([]),
  taxesDue: z.array(calculatorItemSchema).default([]),
  rentDue: z.array(calculatorItemSchema).default([]),
  otherBills: z.array(calculatorItemSchema).default([]),
});

export const netWorthCalculationInputSchema = z.object({
  cashInHand: z.array(calculatorItemSchema).default([]),
  cashInBank: z.array(calculatorItemSchema).default([]),
  deposits: z.array(calculatorItemSchema).default([]),
  futureDeposits: z.array(calculatorItemSchema).default([]),
  loans: z.array(calculatorItemSchema).default([]),
  loansGiven: z.array(calculatorItemSchema).default([]),
  vehicles: z.array(calculatorItemSchema).default([]),
  furnishings: z.array(calculatorItemSchema).default([]),
  assets: z.array(calculatorItemSchema).default([]),
  tradeInventory: z.array(calculatorItemSchema).default([]),
  otherAssets: z.array(calculatorItemSchema).default([]),
  shares: z.array(calculatorItemSchema).default([]),
  pensions: z.array(calculatorItemSchema).default([]),
  mutualFunds: z.array(calculatorItemSchema).default([]),
  otherInvestments: z.array(calculatorItemSchema).default([]),
  realEstateProperties: z.array(calculatorItemSchema).default([]),
  mortgage: z.array(calculatorItemSchema).default([]),
  borrowedMoney: z.array(calculatorItemSchema).default([]),
  goodsBoughtOnCredit: z.array(calculatorItemSchema).default([]),
  taxesDue: z.array(calculatorItemSchema).default([]),
  rentDue: z.array(calculatorItemSchema).default([]),
  otherBills: z.array(calculatorItemSchema).default([]),
});

export const financialHealthInputSchema = z.object({
  monthlyIncome: z.number().nonnegative().default(0),
  monthlyExpenses: z.number().nonnegative().default(0),
  housing_mortgage_rent: z.number().nonnegative().default(0),
  housing_repairs: z.number().nonnegative().default(0),
  utilities_energy_water: z.number().nonnegative().default(0),
  utilities_phone: z.number().nonnegative().default(0),
  food_groceries: z.number().nonnegative().default(0),
  food_outing: z.number().nonnegative().default(0),
  family_education: z.number().nonnegative().default(0),
  family_support: z.number().nonnegative().default(0),
  family_help: z.number().nonnegative().default(0),
  health_medical: z.number().nonnegative().default(0),
  health_fitness: z.number().nonnegative().default(0),
  transport_loan: z.number().nonnegative().default(0),
  transport_running: z.number().nonnegative().default(0),
  debts_credit_cards: z.number().nonnegative().default(0),
  debts_other: z.number().nonnegative().default(0),
  fun_media: z.number().nonnegative().default(0),
  fun_hobbies: z.number().nonnegative().default(0),
  others_personal: z.number().nonnegative().default(0),
  others_misc: z.number().nonnegative().default(0),
  totalSavings: z.number().nonnegative().default(0),
  totalInvestments: z.number().nonnegative().default(0),
  totalDebt: z.number().nonnegative().default(0),
  emergencyFundMonths: z.number().nonnegative().default(0),
});

export const hajjCalculationInputSchema = z.object({
  package: z.string().default("Not Selected"),
  cost: z.number().positive(),
  targetYear: z.string().optional(),
  monthlyContribution: z.number().nonnegative().default(0),
  duration: z.number().nonnegative().default(0),
  expectedReturn: z.number().nonnegative().default(0),
  totalAtJourney: z.number().nonnegative().default(0),
  annualInflationRate: z.number().nonnegative().default(0.1),
});

// Output Schemas
export const zakatOutputSchema = z.object({
  totalAssets: z.number(),
  totalLiabilities: z.number(),
  netWorth: z.number(),
  zakatDue: z.number(),
  nisabThreshold: z.number(),
  isZakatDue: z.boolean(),
  breakdown: z.object({
    cashInHand: z.number(),
    cashInBank: z.number(),
    deposits: z.number(),
    loans: z.number(),
    shares: z.number(),
    pensions: z.number(),
    mutualFunds: z.number(),
    otherInvestments: z.number(),
    realEstate: z.number(),
    goldAndSilver: z.number(),
    tradeInventory: z.number(),
    otherAssets: z.number(),
    borrowedMoney: z.number(),
    goodsBoughtOnCredit: z.number(),
    taxesDue: z.number(),
    rentDue: z.number(),
    otherBills: z.number(),
  }),
});

export const netWorthOutputSchema = z.object({
  totalAssets: z.number(),
  totalLiabilities: z.number(),
  netWorth: z.number(),
  classification: z.enum(["Positive Net Worth", "Negative Net Worth", "Neutral Net Worth"]),
  breakdown: z.object({
    cash: z.object({
      cashInHand: z.number(),
      cashInBank: z.number(),
      deposits: z.number(),
      loans: z.number(),
      total: z.number(),
    }),
    assets: z.object({
      vehicles: z.number(),
      furnishings: z.number(),
      jewelry: z.number(),
      tradeInventory: z.number(),
      otherAssets: z.number(),
      total: z.number(),
    }),
    investments: z.object({
      shares: z.number(),
      pensions: z.number(),
      mutualFunds: z.number(),
      otherInvestments: z.number(),
      realEstate: z.number(),
      total: z.number(),
    }),
    liabilities: z.object({
      mortgage: z.number(),
      borrowedMoney: z.number(),
      goodsBoughtOnCredit: z.number(),
      taxesDue: z.number(),
      rentDue: z.number(),
      otherBills: z.number(),
      total: z.number(),
    }),
  }),
});

export const financialHealthOutputSchema = z.object({
  score: z.number().min(4).max(12),
  financial_health: z.enum(["Good", "Fair", "Poor"]),
  income: z.object({
    wages: z.number(),
    fixedReturn: z.number(),
    investmentIncome: z.number(),
    otherIncome: z.number(),
    total: z.number(),
  }),
  expenses: z.object({
    housing: z.number(),
    utilities: z.number(),
    food: z.number(),
    family: z.number(),
    health: z.number(),
    transport: z.number(),
    debts: z.number(),
    fun: z.number(),
    others: z.number(),
    total: z.number(),
  }),
  potentialSavings: z.number(),
  metrics: z.object({
    savingsRate: z.number(),
    debtToIncomeRatio: z.number(),
    emergencyFundMonths: z.number(),
    investmentRatio: z.number(),
  }),
  scores: z.object({
    savingsScore: z.number().min(1).max(3),
    debtScore: z.number().min(1).max(3),
    emergencyScore: z.number().min(1).max(3),
    investmentScore: z.number().min(1).max(3),
  }),
  recommendations: z.object({
    doing_well: z.array(z.string()),
    improve: z.array(z.string()),
    stop_doing: z.array(z.string()),
  }),
});

export const hajjOutputSchema = z.object({
  package: z.string(),
  initialCost: z.number(),
  monthlyContribution: z.number(),
  yearsRequired: z.number(),
  monthsRequired: z.number(),
  finalHajjCost: z.number(),
  totalSavings: z.number(),
  targetYear: z.string().optional(),
  inflationRate: z.number(),
  canAfford: z.boolean(),
});
