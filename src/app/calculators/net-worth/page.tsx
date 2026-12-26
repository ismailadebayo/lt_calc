"use client";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import CalculatorLayout from "@/components/layout/CalculatorLayout";

import NetWorthOptions from "@/components/ui/netWorth/netWorthOptions";
import NetWorthCash from "@/components/ui/netWorth/netWorthCash";
import NetWorthAssets from "@/components/ui/netWorth/netWorthAssets";
import NetWorthInvestments from "@/components/ui/netWorth/netWorthInvestments";
import NetWorthLiabilities from "@/components/ui/netWorth/netWorthLiabilities";
import NetWorthResults from "@/components/ui/netWorth/netWorthResults";

import MobileNetWorthOptions from "@/components/ui/netWorth/mobile/mobileNetWorthOptions";
import MobileNetWorthCash from "@/components/ui/netWorth/mobile/mobileNetWorthCash";
import MobileNetWorthAssets from "@/components/ui/netWorth/mobile/mobileNetWorthAssets";
import MobileNetWorthInvestments from "@/components/ui/netWorth/mobile/mobileNetWorthInvestments";
import MobileNetWorthLiabilities from "@/components/ui/netWorth/mobile/mobileNetWorthLiabilities";
import MobileNetWorthResults from "@/components/ui/netWorth/mobile/mobileNetWorthResults";

import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@mui/material";

const steps = ["Cash", "Assets", "Investments", "Liabilities", "Result"];

// import { NET_WORTH_STORAGE_KEYS } from "@/utils/localData";
// import { useCalculatorStore } from "@/hooks/useCalculators";

import { NetWorthFormValues } from "@/types/calculator";

const NetWorthCalculator = () => {
  const router = useRouter();
  const methods = useForm<NetWorthFormValues>();
  // const { refreshData } = useCalculatorStore();
  const [activeStep, setActiveStep] = useState(0);
  const [isFlowStarted, setIsFlowStarted] = useState(false);

  const { width } = useWindowSize();
  const theme = useTheme();
  const isMobile = width < theme.breakpoints.values.md;

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () =>
    activeStep > 0 ? setActiveStep((prev) => prev - 1) : router.back();
  // const handleReset = () => {
  //   NET_WORTH_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
  //   localStorage.removeItem("net_worth_data");
  //   refreshData();
  //   methods.reset();
  //   setActiveStep(0);
  //   setIsFlowStarted(false);
  // };
  const handleStartFlow = () => {
    setIsFlowStarted(true);
    handleNext();
  };

  useEffect(() => {
    const saved = localStorage.getItem("net_worth_data");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setActiveStep(parsed.activeStep || 0);
        setIsFlowStarted(parsed.isFlowStarted || false);
      } catch (e) {
        console.error("Error parsing saved net worth data:", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "net_worth_data",
      JSON.stringify({
        activeStep,
        isFlowStarted,
      })
    );
  }, [activeStep, isFlowStarted]);

  return (
    <CalculatorLayout
      title="Networth Calculator"
      steps={steps}
      activeStepIndex={activeStep - 1}
      handleBack={handleBack}
      showStepper={activeStep !== 0}
    >
      {isMobile ? (
        <>
          {activeStep === 0 && (
            <MobileNetWorthOptions
              handleNext={handleStartFlow}
              methods={methods}
            />
          )}
          {isFlowStarted && (
            <>
              {activeStep === 1 && (
                <MobileNetWorthCash
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 2 && (
                <MobileNetWorthAssets
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 3 && (
                <MobileNetWorthInvestments
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 4 && (
                <MobileNetWorthLiabilities
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 5 && (
                <MobileNetWorthResults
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
            <NetWorthOptions
              handleNext={handleStartFlow}
              methods={methods}
            />
          )}
          {isFlowStarted && (
            <>
              {activeStep === 1 && (
                <NetWorthCash
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 2 && (
                <NetWorthAssets
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 3 && (
                <NetWorthInvestments
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 4 && (
                <NetWorthLiabilities
                  handleNext={handleNext}
                  handleBack={handleBack}
                  methods={methods}
                />
              )}
              {activeStep === 5 && (
                <NetWorthResults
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

export default NetWorthCalculator;
