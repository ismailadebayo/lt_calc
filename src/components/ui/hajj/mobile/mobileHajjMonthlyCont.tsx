"use client";
import React from "react";
import { RButton } from "../../../nav/Button";
import { RoundedTextField } from "@/components/input/Input";
import { Box } from "@mui/material";
import { UseFormReturn } from "react-hook-form";

interface MobileHajjMonthlyContributionsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn;
}

const MobileHajjMonthlyContributions: React.FC<
  MobileHajjMonthlyContributionsProps
> = ({ handleNext, handleBack, methods }) => {
  return (
    <div className="flex flex-col w-full px-6 py-6 items-center">
      <h2 className="text-xl font-semibold text-center mb-10 text-[#000]">
        Monthly Contributions
      </h2>

      <div className="w-full max-w-sm space-y-12 mb-16">
        <Box className="space-y-4 w-full">
          <RoundedTextField
            name="monthlyContribution"
            label="How much can you contribute monthly?"
            placeholder="50,000"
            control={methods.control}
            isAmount
            variant="big"
          />
        </Box>
      </div>

      <div className="flex gap-3 w-full max-w-sm mt-auto pb-10">
        <RButton
          onClick={handleBack}
          variant="outlined"
          danger
          style={{ flex: 1, height: "48px" }}
        >
          Back
        </RButton>
        <RButton
          onClick={handleNext}
          variant="contained"
          danger
          style={{ flex: 1, height: "48px" }}
        >
          Next
        </RButton>
      </div>
    </div>
  );
};

export default MobileHajjMonthlyContributions;
