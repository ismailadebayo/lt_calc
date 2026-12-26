"use client";
import React from "react";
import { RButton } from "../../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/material";
import Image from "next/image";

import { FinancialHealthFormValues } from "@/types/calculator";

interface MobileFinancialHealthPlanIntroProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const MobileFinancialHealthPlanIntro: React.FC<
  MobileFinancialHealthPlanIntroProps
> = ({ handleNext, handleBack }) => {
  return (
    <div className="flex flex-col w-full px-6 py-8 items-center">
      <div className="w-full max-w-sm mb-6 flex justify-center">
        <Image
          width={200}
          height={200}
          src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2Fd900d71df8ba4164be2de9869b753c52?format=webp&width=800&height=1200"
          alt="Financial Health Plan"
          className="w-full h-full object-contain border-0 rounded-xl"
        />
      </div>

      <div className="w-full max-w-sm space-y-6">
        <h2 className="text-xl font-semibold text-center leading-tight">
          Evaluate Your Financial Health
        </h2>

        <Box className="space-y-4">
          <Typography className="text-sm font-light leading-relaxed text-justify text-[#505050]">
            Our Financial Health Plan (FHP) Calculator helps you evaluate your
            current financial position by comparing your actual monthly income
            and expenses against your planned budget. It provides clear insights
            into your spending habits, cash flow, and overall financial
            wellbeing, enabling you to make informed decisions and build a
            stronger financial future.
          </Typography>
          <Typography className="text-sm font-light leading-relaxed text-center text-[#505050] italic">
            Please note that the results provided by this calculator are for
            informational purposes only and should not be considered as
            professional financial advice.
          </Typography>
        </Box>

        <div className="flex gap-3 w-full pt-4">
          <RButton
            onClick={handleBack}
            danger
            variant="outlined"
            style={{ flex: 1, height: "48px" }}
          >
            Back
          </RButton>
          <RButton
            onClick={handleNext}
            danger
            style={{ flex: 1, height: "48px" }}
          >
            Start
          </RButton>
        </div>
      </div>
    </div>
  );
};

export default MobileFinancialHealthPlanIntro;
