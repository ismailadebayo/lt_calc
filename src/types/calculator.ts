import { FieldValues } from "react-hook-form";

export interface CalculatorItem {
  id?: string;
  name?: string;
  amount?: string;
  value?: string;
  liabilityValue?: string;
  bankName?: string;
  beneficiary?: string;
  description?: string;
  [key: string]: any;
}

export interface ZakatDetailedTotals {
  cashInHand: number;
  cashInBank: number;
  deposits: number;
  loans: number;
  shares: number;
  pensions: number;
  mutualFunds: number;
  otherInvestments: number;
  realEstate: number;
  goldAndSilver: number;
  tradeInventory: number;
  otherAssets: number;
  borrowedMoney: number;
  goodsBoughtOnCredit: number;
  taxesDue: number;
  rentDue: number;
  otherBills: number;
}

export interface NetWorthDetailedTotals {
  cash: {
    cashInHand: number;
    cashInBank: number;
    deposits: number;
    loans: number;
  };
  assets: {
    vehicles: number;
    furnishings: number;
    jewelry: number;
    tradeInventory: number;
    otherAssets: number;
  };
  investments: {
    shares: number;
    pensions: number;
    mutualFunds: number;
    otherInvestments: number;
    realEstate: number;
  };
  liabilities: {
    mortgage: number;
    borrowedMoney: number;
    goodsBoughtOnCredit: number;
    taxesDue: number;
    rentDue: number;
    otherBills: number;
  };
}

export interface FinancialHealthPlanTotals {
  income: {
    wages: number;
    fixedReturn: number;
    investmentIncome: number;
    otherIncome: number;
    total: number;
  };
  expenses: {
    housing: number;
    utilities: number;
    food: number;
    family: number;
    health: number;
    transport: number;
    debts: number;
    fun: number;
    others: number;
    total: number;
  };
  potentialSavings: number;
}

export interface HajjTotals {
  package: string;
  cost: number;
  targetYear: string;
  monthlyContribution: number;
  duration: number;
  expectedReturn: number;
  totalAtJourney: number;
}

export interface PieChartData {
  id: string | number;
  value: number;
  color?: string;
  label?: string;
}

export interface PieChartSeries {
  id?: string;
  data: PieChartData[];
  innerRadius?: number;
  outerRadius?: number;
  arcLabel?: (item: any) => string;
}

export interface FinancialHealthFormValues extends FieldValues {
  // Core financial metrics (for score calculation)
  totalSavings: string;
  totalInvestments: string;
  totalDebt: string;
  emergencyFundMonths: string;
  
  // Income fields (actual vs budget)
  wagesActual: string;
  wagesBudget: string;
  fixedReturnActual: string;
  fixedReturnBudget: string;
  investmentIncomeActual: string;
  investmentIncomeBudget: string;
  otherIncomeActual: string;
  otherIncomeBudget: string;
  
  // Expense fields (actual vs budget)
  // Housing
  housingMortgageActual: string;
  housingMortgageBudget: string;
  housingRepairsActual: string;
  housingRepairsBudget: string;
  
  // Utilities
  utilitiesActual: string;
  utilitiesBudget: string;
  
  // Food
  foodActual: string;
  foodBudget: string;
  
  // Family
  familyActual: string;
  familyBudget: string;
  
  // Health
  healthActual: string;
  healthBudget: string;
  
  // Transport
  transportActual: string;
  transportBudget: string;
  
  // Debts
  debtsActual: string;
  debtsBudget: string;
  
  // Fun
  funActual: string;
  funBudget: string;
  
  // Others
  othersActual: string;
  othersBudget: string;
  
  // Metadata
  selectedOption?: "investment" | "contribution";
}

export interface FinancialHealthScoreResult {
  financial_health: "Good" | "Fair" | "Poor";
  score: number;
  doing_well: string[];
  improve: string[];
  stop_doing: string[];
}

export interface ZakatFormValues extends FieldValues {
  nisab?: string;
  nisabDate?: string;
  [key: string]: any;
}

export interface NetWorthFormValues extends FieldValues {
  [key: string]: any;
}

export interface HajjFormValues extends FieldValues {
  package?: string;
  cost?: string;
  targetYear?: string;
  monthlyContribution?: string;
  duration?: string;
  expectedReturn?: string;
  startDate?: Date | null;
}
