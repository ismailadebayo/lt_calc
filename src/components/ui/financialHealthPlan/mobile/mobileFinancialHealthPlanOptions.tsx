import React from "react";
import { RButton } from "../../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Box from "@mui/material/Box";
import Image from "next/image";

import { FinancialHealthFormValues } from "@/types/calculator";

interface MobileFinancialHealthPlanOptionsProps {
  open: boolean;
  handleOpen: () => void;
  handleClose: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
  handleOptionSelect: (option: "investment" | "contribution") => void;
}

const MobileFinancialHealthPlanOptions: React.FC<
  MobileFinancialHealthPlanOptionsProps
> = ({ handleOptionSelect }) => {
  return (
    <div className="flex flex-col w-full px-6 py-10 items-center justify-center text-center">
      <div className="mb-8">
        <Image
          width={200}
          height={194}
          src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2F412e7217d0a34102b45f5fffe0510728?format=webp&width=800&height=1200"
          alt="Financial Health Plan"
          className="w-60 h-auto object-contain rounded-xl border"
          priority
        />
      </div>
      <div className="w-full max-w-sm">
        <div className="pb-8 space-y-4">
          <h2 className="text-2xl font-bold text-[#BF0401] leading-tight mx-auto px-4">
            Assess your Financial Health
          </h2>
          <p className="text-sm font-normal text-[#505050] leading-relaxed px-2">
            Understand your spending behavior through a review of your income and expenses.
          </p>
        </div>
        <Box className="space-y-4 w-full px-2">
          <RButton
            onClick={() => handleOptionSelect("investment")}
            fullWidth
            danger
            style={{ height: "52px" }}
          >
            Get Started
          </RButton>
        </Box>
      </div>
    </div>
  );
};

export default MobileFinancialHealthPlanOptions;
