"use client";
import React from "react";
import { RButton } from "../../../nav/Button";
import { RoundedTextField } from "@/components/input/Input";
import { Typography, Box } from "@mui/material";
import { UseFormReturn } from "react-hook-form";

interface MobileFinancialHealthPlanMonthlyContributionsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn;
}

const MobileFinancialHealthPlanMonthlyContributions: React.FC<
  MobileFinancialHealthPlanMonthlyContributionsProps
> = ({ handleNext, handleBack, methods }) => {
  return (
    <div className="flex flex-col w-full px-6 py-6 items-center">
      <h2 className="text-xl font-semibold text-center mb-10">
        Monthly Contributions
      </h2>

      <div className="w-full max-w-sm space-y-12 mb-16">
        <Box className="space-y-4">
          <RoundedTextField
            name="monthNumberTerminate"
            label="How many months from now do you plan to terminate your investment?"
            placeholder="20"
            control={methods.control}
            variant="big"
          />
          <div className="flex justify-end pr-2 -mt-10 pt-8">
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: "14px",
                color: "#A0A3BD",
              }}
            >
              Months
            </Typography>
          </div>
        </Box>

        <Box className="space-y-4">
          <RoundedTextField
            name="monthNumberContributions"
            label="How many monthly contributions are you planning to make?"
            placeholder="20"
            control={methods.control}
            variant="big"
          />
          <div className="flex justify-end pr-2 -mt-10 pt-8">
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: "14px",
                color: "#A0A3BD",
              }}
            >
              Months
            </Typography>
          </div>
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

export default MobileFinancialHealthPlanMonthlyContributions;
