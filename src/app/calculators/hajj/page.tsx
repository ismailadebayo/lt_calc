"use client";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import CalculatorLayout from "@/components/layout/CalculatorLayout";
// import Image from "next/image";

import HajjIntro from "@/components/ui/hajj/hajjIntro";
import HajjOptions from "@/components/ui/hajj/hajjOptions";
import HajjStart from "@/components/ui/hajj/hajjStart";
import HajjExpenses from "@/components/ui/hajj/hajjExpenses";
import HajjMonthlyContributions from "@/components/ui/hajj/hajjMonthlyCont";
import HajjResults from "@/components/ui/hajj/hajjResults";

import MobileHajjOptions from "@/components/ui/hajj/mobile/mobileHajjOptions";
import MobileHajjIntro from "@/components/ui/hajj/mobile/mobileHajjIntro";
import MobileHajjStart from "@/components/ui/hajj/mobile/mobileHajjStart";
import MobileHajjExpenses from "@/components/ui/hajj/mobile/mobileHajjExpenses";
import MobileHajjMonthlyCont from "@/components/ui/hajj/mobile/mobileHajjMonthlyCont";
import MobileHajjResults from "@/components/ui/hajj/mobile/mobileHajjResults";

import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@mui/material";
 
import { useCalculatorStore } from "@/hooks/useCalculators";

const steps = [
  "Introduction",
  "Start Date",
  "Expenses",
  "Monthly Contributions",
  "Results",
];

import { HajjFormValues } from "@/types/calculator";

const HajjPage = () => {
  const router = useRouter();
  const methods = useForm<HajjFormValues>();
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
  //   setData("hajj_data", []);
  //   methods.reset();
  //   setActiveStep(0);
  //   setSelectedOption(null);
  // };
  const handleOptionSelect = (option: "investment" | "contribution") => {
    setSelectedOption(option);
    handleNext();
  };

  const watchAllFields = methods.watch();

  // Load from store on mount
  useEffect(() => {
    const state = useCalculatorStore.getState();
    const saved = state.storage.hajj_data?.[0];
    if (saved) {
      methods.reset(saved);
      if (saved.selectedOption) {
        setSelectedOption(saved.selectedOption);
      }
    }
  }, [methods]);

  // Update store when form or options change
  useEffect(() => {
    if (Object.keys(watchAllFields).length > 0) {
      setData("hajj_data", [
        {
          ...watchAllFields,
          selectedOption,
        },
      ]);
    }
  }, [watchAllFields, selectedOption, setData]);

  return (
    <CalculatorLayout
      title="Hajj Calculator"
      steps={steps}
      activeStepIndex={activeStep - 1}
      handleBack={handleBack}
      showStepper={activeStep !== 0}
    >
      <div className="w-full flex flex-col items-center">
        {isMobile ? (
          <>
            {activeStep === 0 && (
              <MobileHajjOptions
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
                  <MobileHajjIntro
                    handleNext={handleNext}
                    handleBack={handleBack}
                    methods={methods}
                  />
                )}
                {activeStep === 2 && (
                  <MobileHajjStart
                    handleNext={handleNext}
                    handleBack={handleBack}
                    methods={methods}
                  />
                )}
                {activeStep === 3 && (
                  <MobileHajjExpenses
                    handleNext={handleNext}
                    handleBack={handleBack}
                    methods={methods}
                  />
                )}
                {activeStep === 4 && (
                  <MobileHajjMonthlyCont
                    handleNext={handleNext}
                    handleBack={handleBack}
                    methods={methods}
                  />
                )}
                {activeStep === 5 && (
                  <MobileHajjResults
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
              <HajjOptions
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
                  <HajjIntro
                    handleNext={handleNext}
                    handleBack={handleBack}
                    methods={methods}
                  />
                )}
                {activeStep === 2 && (
                  <HajjStart
                    handleNext={handleNext}
                    handleBack={handleBack}
                    methods={methods}
                  />
                )}
                {activeStep === 3 && (
                  <HajjExpenses
                    handleNext={handleNext}
                    handleBack={handleBack}
                    methods={methods}
                  />
                )}
                {activeStep === 4 && (
                  <HajjMonthlyContributions
                    handleNext={handleNext}
                    handleBack={handleBack}
                    methods={methods}
                  />
                )}
                {activeStep === 5 && (
                  <HajjResults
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

        {activeStep === 5 && !isMobile && (
          <div className="w-full absolute z-0 bottom-0 left-0 pointer-events-none">
            <img
              src="/assets/images/hajjBG.png"
              alt="HAJJ"
              className="w-full opacity-50"
            />
          </div>
        )}
      </div>
    </CalculatorLayout>
  );
};

export default HajjPage;
