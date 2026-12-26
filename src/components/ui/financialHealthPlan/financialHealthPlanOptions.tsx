import React from "react";

import { RButton } from "../../nav/Button";
import { UseFormReturn } from "react-hook-form";

import Box from "@mui/material/Box";
import Image from "next/image";

import { FinancialHealthFormValues } from "@/types/calculator";

interface FinancialHealthPlanOptionsProps {
  open: boolean;
  handleOpen: () => void;
  handleClose: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
  handleOptionSelect: (option: "investment" | "contribution") => void;
}

const FinancialHealthPlanOptions: React.FC<FinancialHealthPlanOptionsProps> = ({
  // open,
  // handleOpen,
  // handleClose,
  // methods,
  handleOptionSelect,
}) => {
  return (
    <div className="flex flex-row w-full max-w-5xl mx-auto px-8 py-12 items-center justify-between gap-12">
      <div className="text-center flex justify-center">
        <Image
          width={350}
          height={230}
          src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2F412e7217d0a34102b45f5fffe0510728?format=webp&width=800&height=1200"
          alt="Financial Health Plan"
          className="max-w-[450px] lg:w-[800px] rounded-xl object-contain border-0 rounded-xl"
        />
      </div>
      <div className="w-[383px] mt-[40px] text-center flex-col items-center justify-center">
        <div className="pb-6 flex flex-col items-center">
          <h2 className="text-[24px] text-center font-[700] pb-4 text-[#BF0401] w-[240px] leading-[23px]">
            Assess your Financial Health
          </h2>
          <p className="text-[16px] w-[268px] font-[400] text-[#505050] pb-4 leading-[18px]">
            Understand your spending behavior through a review of your income and expenses.
          </p>
        </div>
        <Box>
          <RButton
            onClick={() => handleOptionSelect("investment")}
            fullWidth
            danger
            style={{ marginBottom: "15px" }}
          >
            Get Started
          </RButton>
        </Box>
      </div>
    </div>
  );
};

export default FinancialHealthPlanOptions;
