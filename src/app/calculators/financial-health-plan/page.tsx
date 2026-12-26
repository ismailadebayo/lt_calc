"use client";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import CalculatorLayout from "@/components/layout/CalculatorLayout";

import FinancialHealthPlanIntro from "@/components/ui/financialHealthPlan/financialHealthPlanIntro";
import FinancialHealthPlanOptions from "@/components/ui/financialHealthPlan/financialHealthPlanOptions";
import FinancialHealthPlanIncomeAndAssets from "@/components/ui/financialHealthPlan/financialHealthPlanIncomeAndAssets";
import FinancialHealthPlanExpenses from "@/components/ui/financialHealthPlan/financialHealthPlanExpenses";
import FinancialHealthPlanResults from "@/components/ui/financialHealthPlan/financialHealthPlanResults";

import MobileFinancialHealthPlanOptions from "@/components/ui/financialHealthPlan/mobile/mobileFinancialHealthPlanOptions";
import MobileFinancialHealthPlanIntro from "@/components/ui/financialHealthPlan/mobile/mobileFinancialHealthPlanIntro";
import MobileFinancialHealthPlanIncomeAndAssets from "@/components/ui/financialHealthPlan/mobile/mobileFinancialHealthPlanIncomeAndAssets";
import MobileFinancialHealthPlanExpenses from "@/components/ui/financialHealthPlan/mobile/mobileFinancialHealthPlanExpenses";
import MobileFinancialHealthPlanResults from "@/components/ui/financialHealthPlan/mobile/mobileFinancialHealthPlanResults";

import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@mui/material";

import { useCalculatorStore } from "@/hooks/useCalculators";
import { FinancialHealthFormValues } from "@/types/calculator";

const steps = ["Introduction", "Income & Assets", "Expenditure", "Results"];
 
const FinancialHealthPlan = () => {
  const router = useRouter();
  const methods = useForm<FinancialHealthFormValues>({
    defaultValues: {
      totalSavings: "0",
      totalInvestments: "0",
      totalDebt: "0",
      emergencyFundMonths: "0",
      wagesActual: "0",
      wagesBudget: "0",
      fixedReturnActual: "0",
      fixedReturnBudget: "0",
      investmentIncomeActual: "0",
      investmentIncomeBudget: "0",
      otherIncomeActual: "0",
      otherIncomeBudget: "0",
      housingMortgageActual: "0",
      housingMortgageBudget: "0",
      housingRepairsActual: "0",
      housingRepairsBudget: "0",
      utilitiesActual: "0",
      utilitiesBudget: "0",
      foodActual: "0",
      foodBudget: "0",
      familyActual: "0",
      familyBudget: "0",
      healthActual: "0",
      healthBudget: "0",
      transportActual: "0",
      transportBudget: "0",
      debtsActual: "0",
      debtsBudget: "0",
      funActual: "0",
      funBudget: "0",
      othersActual: "0",
      othersBudget: "0",
    },
  });
  const [activeStep, setActiveStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<
    "investment" | "contribution" | null
  >(null);

  const { width } = useWindowSize();
  const theme = useTheme();
  const isMobile = width < theme.breakpoints.values.md;

  const setData = useCalculatorStore((state) => state.setData);

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () =>
    activeStep > 0 ? setActiveStep((prev) => prev - 1) : router.back();
  // const handleReset = () => {
  //   setData("financial_health_plan_data", []);
  //   methods.reset();
  //   setActiveStep(0);
  //   setSelectedOption(null);
  // };
  const handleOptionSelect = (option: "investment" | "contribution") => {
    setSelectedOption(option);
    handleNext();
  };

  // Persist form data via centralized store
  const watchAllFields = methods.watch();

  // Load from store on mount
  useEffect(() => {
    const state = useCalculatorStore.getState();
    const saved = state.storage.financial_health_plan_data?.[0];
    if (saved) {
      methods.reset(saved as any);
      if (saved.selectedOption) {
        setSelectedOption(saved.selectedOption);
      }
    }
  }, [methods]);

  // Update store when form or options change
  useEffect(() => {
    if (Object.keys(watchAllFields).length > 0) {
      setData("financial_health_plan_data", [
        {
          ...watchAllFields,
          selectedOption,
        },
      ]);
    }
  }, [watchAllFields, selectedOption, setData]);

  return (
    <CalculatorLayout
      title="Financial Health Planner"
      steps={steps}
      activeStepIndex={activeStep - 1}
      handleBack={handleBack}
      showStepper={activeStep !== 0}
    >
      {isMobile ? (
        <>
          {activeStep === 0 && (
            <MobileFinancialHealthPlanOptions
              handleOptionSelect={handleOptionSelect}
              methods={methods}
              open={false}
              handleOpen={() => {}}
              handleClose={() => {}}
            />
          )}
          {selectedOption && (
            <>
              {activeStep === 1 && (
                <MobileFinancialHealthPlanIntro
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 2 && (
                <MobileFinancialHealthPlanIncomeAndAssets
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 3 && (
                <MobileFinancialHealthPlanExpenses
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 4 && (
                <MobileFinancialHealthPlanResults
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                  // handleReset={handleReset}
                />
              )}
            </>
          )}
        </>
      ) : (
        <>
          {activeStep === 0 && (
            <FinancialHealthPlanOptions
              handleOptionSelect={handleOptionSelect}
              methods={methods}
              open={false}
              handleOpen={() => {}}
              handleClose={() => {}}
            />
          )}
          {selectedOption && (
            <>
              {activeStep === 1 && (
                <FinancialHealthPlanIntro
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 2 && (
                <FinancialHealthPlanIncomeAndAssets
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 3 && (
                <FinancialHealthPlanExpenses
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 4 && (
                <FinancialHealthPlanResults
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                  // handleReset={handleReset}
                />
              )}
            </>
          )}
        </>
      )}
    </CalculatorLayout>
  );
};

export default FinancialHealthPlan;
