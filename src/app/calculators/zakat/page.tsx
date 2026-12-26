"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import CalculatorLayout from "@/components/layout/CalculatorLayout";
 
import ZakatIntro from "@/components/ui/zakat/zakatIntro";
import ZakatCash from "@/components/ui/zakat/zakatCash";
import ZakatInvestment from "@/components/ui/zakat/zakatInvestment";
import ZakatOther from "@/components/ui/zakat/zakatOther";
import ZakatLiabilities from "@/components/ui/zakat/zakatLiabilities";
import ZakatResults from "@/components/ui/zakat/zakatResults";

import MobileZakatCash from "@/components/ui/zakat/mobile/mobileZakatCash";
import MobileZakatIntro from "@/components/ui/zakat/mobile/mobileZakatIntro";
import MobileZakatInvestment from "@/components/ui/zakat/mobile/mobileZakatInvestment";
import MobileZakatOther from "@/components/ui/zakat/mobile/mobileZakatOther";
import MobileZakatLiabilities from "@/components/ui/zakat/mobile/mobileZakatLiabilities";
import MobileZakatResults from "@/components/ui/zakat/mobile/mobileZakatResults";

import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@mui/material";

const steps = [
  "Introduction",
  "Cash",
  "Investments",
  "Other Assets",
  "Liabilities",
  "Result",
];

// import { ZAKAT_STORAGE_KEYS } from "@/utils/localData";
// import { useCalculatorStore } from "@/hooks/useCalculators";

import { ZakatFormValues } from "@/types/calculator";

const ZakatPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { width } = useWindowSize();
  const theme = useTheme();
  const isMobile = width < theme.breakpoints.values.md;

  const methods = useForm<ZakatFormValues>({
    defaultValues: {
      step_1: {
        cash_hand: "",
        cash_bank: "",
        receivables_loans: "",
        business_cash: "",
      },
    },
  });

  // const { refreshData } = useCalculatorStore();

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () =>
    activeStep > 0 ? setActiveStep((prev) => prev - 1) : router.back();
  // const handleReset = () => {
  //   ZAKAT_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
  //   localStorage.removeItem("zakat_data");
  //   refreshData();
  //   methods.reset();
  //   setActiveStep(0);
  // };

  return (
    <CalculatorLayout
      title="Zakat Calculator"
      steps={steps}
      activeStepIndex={activeStep}
      handleBack={handleBack}
      showStepper={activeStep !== 0}
    >
      {isMobile ? (
        <>
          {activeStep === 0 && (
            <MobileZakatIntro
              handleNext={handleNext}
              methods={methods}
              open={open}
              handleOpen={() => setOpen(true)}
              handleClose={() => setOpen(false)}
            />
          )}
          {activeStep === 1 && (
            <MobileZakatCash
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
            />
          )}
          {activeStep === 2 && (
            <MobileZakatInvestment
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
            />
          )}
          {activeStep === 3 && (
            <MobileZakatOther
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
            />
          )}
          {activeStep === 4 && (
            <MobileZakatLiabilities
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
            />
          )}
          {activeStep === 5 && (
            <MobileZakatResults
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
              // handleReset={handleReset}
            />
          )}
        </>
      ) : (
        <>
          {activeStep === 0 && (
            <ZakatIntro
              handleNext={handleNext}
              methods={methods}
              open={open}
              handleOpen={() => setOpen(true)}
              handleClose={() => setOpen(false)}
            />
          )}
          {activeStep === 1 && (
            <ZakatCash
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
            />
          )}
          {activeStep === 2 && (
            <ZakatInvestment
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
            />
          )}
          {activeStep === 3 && (
            <ZakatOther
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
            />
          )}
          {activeStep === 4 && (
            <ZakatLiabilities
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
            />
          )}
          {activeStep === 5 && (
            <ZakatResults
              handleNext={handleNext}
              handleBack={handleBack}
              methods={methods}
              // handleReset={handleReset}
            />
          )}
        </>
      )}
    </CalculatorLayout>
  );
};

export default ZakatPage;
