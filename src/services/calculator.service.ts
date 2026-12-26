import {
  zakatCalculationInputSchema,
  netWorthCalculationInputSchema,
  financialHealthInputSchema,
  hajjCalculationInputSchema,
  type CalculatorItem,
} from "@/schemas/calculator.schemas";
import { z } from "zod";

/**
 * Utility function to calculate sum from calculator items
 */
const calculateSum = (items: CalculatorItem[]): number => {
  return items.reduce((total, item) => {
    const value = parseFloat(
      item.amount || item.value || item.liabilityValue || "0"
    );
    return total + (isNaN(value) ? 0 : value);
  }, 0);
};

/**
 * Zakat Calculation Service
 */
export class ZakatCalculationService {
  static calculate(input: z.infer<typeof zakatCalculationInputSchema>) {
    const validated = zakatCalculationInputSchema.parse(input);

    const breakdown = {
      cashInHand: calculateSum(validated.cashInHand),
      cashInBank: calculateSum(validated.cashInBank),
      deposits: calculateSum(validated.deposits),
      loans: calculateSum(validated.loans),
      shares: calculateSum(validated.shares),
      pensions: calculateSum(validated.pensions),
      mutualFunds: calculateSum(validated.mutualFunds),
      otherInvestments: calculateSum(validated.otherInvestments),
      realEstate: calculateSum(validated.realEstateProperties),
      goldAndSilver: calculateSum(validated.assets),
      tradeInventory: calculateSum(validated.tradeInventory),
      otherAssets: calculateSum(validated.otherAssets),
      borrowedMoney: calculateSum(validated.borrowedMoney),
      goodsBoughtOnCredit: calculateSum(validated.goodsBoughtOnCredit),
      taxesDue: calculateSum(validated.taxesDue),
      rentDue: calculateSum(validated.rentDue),
      otherBills: calculateSum(validated.otherBills),
    };

    const totalAssets =
      breakdown.cashInHand +
      breakdown.cashInBank +
      breakdown.deposits +
      breakdown.loans +
      breakdown.shares +
      breakdown.pensions +
      breakdown.mutualFunds +
      breakdown.otherInvestments +
      breakdown.realEstate +
      breakdown.goldAndSilver +
      breakdown.tradeInventory +
      breakdown.otherAssets;

    const totalLiabilities =
      breakdown.borrowedMoney +
      breakdown.goodsBoughtOnCredit +
      breakdown.taxesDue +
      breakdown.rentDue +
      breakdown.otherBills;

    const netWorth = totalAssets - totalLiabilities;
    const isZakatDue = netWorth >= validated.nisab;
    const zakatDue = isZakatDue ? netWorth * 0.025 : 0;

    return {
      totalAssets,
      totalLiabilities,
      netWorth,
      zakatDue,
      nisabThreshold: validated.nisab,
      isZakatDue,
      breakdown,
    };
  }
}

/**
 * Net Worth Calculation Service
 */
export class NetWorthCalculationService {
  static calculate(input: z.infer<typeof netWorthCalculationInputSchema>) {
    const validated = netWorthCalculationInputSchema.parse(input);

    const cash = {
      cashInHand: calculateSum(validated.cashInHand),
      cashInBank: calculateSum(validated.cashInBank),
      deposits:
        calculateSum(validated.deposits) +
        calculateSum(validated.futureDeposits),
      loans: calculateSum(validated.loans) + calculateSum(validated.loansGiven),
      total: 0,
    };
    cash.total = cash.cashInHand + cash.cashInBank + cash.deposits + cash.loans;

    const assets = {
      vehicles: calculateSum(validated.vehicles),
      furnishings: calculateSum(validated.furnishings),
      jewelry: calculateSum(validated.assets),
      tradeInventory: calculateSum(validated.tradeInventory),
      otherAssets: calculateSum(validated.otherAssets),
      total: 0,
    };
    assets.total =
      assets.vehicles +
      assets.furnishings +
      assets.jewelry +
      assets.tradeInventory +
      assets.otherAssets;

    const investments = {
      shares: calculateSum(validated.shares),
      pensions: calculateSum(validated.pensions),
      mutualFunds: calculateSum(validated.mutualFunds),
      otherInvestments: calculateSum(validated.otherInvestments),
      realEstate: calculateSum(validated.realEstateProperties),
      total: 0,
    };
    investments.total =
      investments.shares +
      investments.pensions +
      investments.mutualFunds +
      investments.otherInvestments +
      investments.realEstate;

    const liabilities = {
      mortgage: calculateSum(validated.mortgage),
      borrowedMoney: calculateSum(validated.borrowedMoney),
      goodsBoughtOnCredit: calculateSum(validated.goodsBoughtOnCredit),
      taxesDue: calculateSum(validated.taxesDue),
      rentDue: calculateSum(validated.rentDue),
      otherBills: calculateSum(validated.otherBills),
      total: 0,
    };
    liabilities.total =
      liabilities.mortgage +
      liabilities.borrowedMoney +
      liabilities.goodsBoughtOnCredit +
      liabilities.taxesDue +
      liabilities.rentDue +
      liabilities.otherBills;

    const totalAssets = cash.total + assets.total + investments.total;
    const totalLiabilities = liabilities.total;
    const netWorth = totalAssets - totalLiabilities;

    let classification: "Positive Net Worth" | "Negative Net Worth" | "Neutral Net Worth" =
      "Neutral Net Worth";
    if (netWorth > 0) classification = "Positive Net Worth";
    else if (netWorth < 0) classification = "Negative Net Worth";

    return {
      totalAssets,
      totalLiabilities,
      netWorth,
      classification,
      breakdown: {
        cash,
        assets,
        investments,
        liabilities,
      },
    };
  }
}

/**
 * Financial Health Calculation Service
 */
export class FinancialHealthService {
  static calculate(input: z.infer<typeof financialHealthInputSchema>) {
    const validated = financialHealthInputSchema.parse(input);

    const income = {
      wages: validated.monthlyIncome,
      fixedReturn: 0,
      investmentIncome: 0,
      otherIncome: 0,
      total: validated.monthlyIncome,
    };

    const expenses = {
      housing: validated.housing_mortgage_rent + validated.housing_repairs,
      utilities: validated.utilities_energy_water + validated.utilities_phone,
      food: validated.food_groceries + validated.food_outing,
      family:
        validated.family_education +
        validated.family_support +
        validated.family_help,
      health: validated.health_medical + validated.health_fitness,
      transport: validated.transport_loan + validated.transport_running,
      debts: validated.debts_credit_cards + validated.debts_other,
      fun: validated.fun_media + validated.fun_hobbies,
      others: validated.others_personal + validated.others_misc,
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

    // Fallback to aggregate if details not provided
    if (expenses.total === 0 && validated.monthlyExpenses > 0) {
      expenses.total = validated.monthlyExpenses;
    }

    const potentialSavings = income.total - expenses.total;

    // Calculate metrics
    const savingsRate =
      income.total > 0 ? (income.total - expenses.total) / income.total : 0;
    const debtToIncomeRatio =
      income.total > 0 ? validated.totalDebt / income.total : 0;
    const investmentRatio =
      income.total > 0 ? validated.totalInvestments / income.total : 0;

    // Calculate individual scores
    let savingsScore = 1;
    if (savingsRate >= 0.2) savingsScore = 3;
    else if (savingsRate >= 0.1) savingsScore = 2;

    let debtScore = 1;
    if (income.total > 0) {
      if (debtToIncomeRatio <= 0.15) debtScore = 3;
      else if (debtToIncomeRatio <= 0.25) debtScore = 2;
    }

    let emergencyScore = 1;
    if (validated.emergencyFundMonths >= 6) emergencyScore = 3;
    else if (validated.emergencyFundMonths >= 3) emergencyScore = 2;

    let investmentScore = 1;
    if (investmentRatio >= 1) investmentScore = 3;
    else if (investmentRatio >= 0.5) investmentScore = 2;

    const totalScore =
      savingsScore + debtScore + emergencyScore + investmentScore;

    let financial_health: "Good" | "Fair" | "Poor" = "Poor";
    if (totalScore >= 10) financial_health = "Good";
    else if (totalScore >= 7) financial_health = "Fair";

    // Generate recommendations
    const doing_well: string[] = [];
    if (savingsRate >= 0.2)
      doing_well.push("You maintain a strong savings habit.");
    if (income.total > 0 && debtToIncomeRatio <= 0.15)
      doing_well.push("Your debt payments are well managed relative to income.");
    if (validated.emergencyFundMonths >= 6)
      doing_well.push("You have a solid emergency fund.");
    if (validated.totalInvestments > 0)
      doing_well.push("You are actively investing for the future.");

    if (doing_well.length === 0 && income.total > 0) {
      doing_well.push("You have a steady income source.");
    }

    const improve: string[] = [];
    if (savingsRate < 0.2)
      improve.push("Increase your savings to at least 20% of income.");
    if (income.total > 0 && debtToIncomeRatio > 0.25)
      improve.push("Reduce debt payments to less than 25% of your income.");
    if (validated.emergencyFundMonths < 6)
      improve.push("Build an emergency fund covering 6 months of expenses.");
    if (validated.totalInvestments === 0)
      improve.push("Start investing to protect your money from inflation.");

    const stop_doing: string[] = [];
    if (debtToIncomeRatio > 0.35)
      stop_doing.push("Stop accumulating more debt—focus on paying down existing obligations.");
    if (expenses.total >= income.total && income.total > 0)
      stop_doing.push("Stop spending more than you earn.");
    if (savingsRate < 0.05)
      stop_doing.push("Stop deferring savings—even small amounts matter.");

    return {
      score: totalScore,
      financial_health,
      income,
      expenses,
      potentialSavings,
      metrics: {
        savingsRate,
        debtToIncomeRatio,
        emergencyFundMonths: validated.emergencyFundMonths,
        investmentRatio,
      },
      scores: {
        savingsScore,
        debtScore,
        emergencyScore,
        investmentScore,
      },
      recommendations: {
        doing_well,
        improve,
        stop_doing,
      },
    };
  }
}

/**
 * Hajj Savings Calculation Service
 */
export class HajjCalculationService {
  static calculate(input: z.infer<typeof hajjCalculationInputSchema>) {
    const validated = hajjCalculationInputSchema.parse(input);

    const initialCost = validated.cost;
    const monthlySavings = validated.monthlyContribution;
    const annualInflationRate = validated.annualInflationRate;

    let totalSavings = 0;
    let currentHajjCost = initialCost;
    let monthsElapsed = 0;
    const maxMonths = 600; // 50 years safety limit

    if (monthlySavings > 0) {
      while (totalSavings < currentHajjCost && monthsElapsed < maxMonths) {
        totalSavings += monthlySavings;
        monthsElapsed += 1;

        // Apply inflation annually
        if (monthsElapsed % 12 === 0) {
          currentHajjCost = currentHajjCost * (1 + annualInflationRate);
        }
      }
    }

    const yearsRequired = monthsElapsed / 12;
    const canAfford = monthsElapsed < maxMonths && monthlySavings > 0;

    return {
      package: validated.package,
      initialCost,
      monthlyContribution: monthlySavings,
      yearsRequired: parseFloat(yearsRequired.toFixed(1)),
      monthsRequired: monthsElapsed,
      finalHajjCost: currentHajjCost,
      totalSavings,
      targetYear: validated.targetYear,
      inflationRate: annualInflationRate,
      canAfford,
    };
  }
}
