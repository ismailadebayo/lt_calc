"use client";
import React from "react";
import { UseFormReturn } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "@/components/nav/Button";
import Image from "next/image";
import { FinancialHealthFormValues } from "@/types/calculator";

interface FinancialHealthPlanAssetsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const FinancialHealthPlanAssets: React.FC<FinancialHealthPlanAssetsProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const { control } = methods;

  return (
    <div className="flex flex-row w-full max-w-[1200px] py-[40px] gap-12 items-start justify-center">
      {/* Left Illustration */}
      <div className="w-[450px] shrink-0 sticky top-10">
        <div className="w-full h-[450px] flex items-center justify-center rounded-[40px] bg-white shadow-sm overflow-hidden p-10">
          <Image
            width={350}
            height={350}
            src="/assets/images/FinancialHealthPlanHero.png"
            alt="Financial Assets"
            className="object-contain"
          />
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 max-w-[600px]">
        <div className="flex items-center gap-2 mb-8">
          <h2 className="text-[28px] font-bold text-[#BF0401]">
            Your Financial Overview
          </h2>
          <div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-[10px] text-gray-500 cursor-help">
            i
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#F0F0F0] space-y-6">
          <div>
            <h3 className="text-[18px] font-semibold text-[#272727] mb-4">
              Assets & Savings
            </h3>
            <div className="space-y-4">
              <RoundedTextField
                name="totalSavings"
                label="Total Savings (Cash in bank, savings accounts)"
                control={control}
                isAmount
                variant="big"
                placeholder="₦ 0"
              />
              <RoundedTextField
                name="totalInvestments"
                label="Total Investments (Stocks, mutual funds, real estate)"
                control={control}
                isAmount
                variant="big"
                placeholder="₦ 0"
              />
            </div>
          </div>

          <div>
            <h3 className="text-[18px] font-semibold text-[#272727] mb-4">
              Debts & Liabilities
            </h3>
            <div className="space-y-4">
              <RoundedTextField
                name="totalDebt"
                label="Total Debt (Loans, credit cards, mortgages)"
                control={control}
                isAmount
                variant="big"
                placeholder="₦ 0"
              />
            </div>
          </div>

          <div>
            <h3 className="text-[18px] font-semibold text-[#272727] mb-4">
              Emergency Preparedness
            </h3>
            <div className="space-y-4">
              <RoundedTextField
                name="emergencyFundMonths"
                label="Emergency Fund (in months of expenses)"
                control={control}
                variant="big"
                placeholder="0"
                // helperText="How many months could you survive without income?"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <RButton
            onClick={handleBack}
            variant="outlined"
            danger
            style={{
              width: "160px",
              height: "50px",
              borderRadius: "25px",
              backgroundColor: "#FFF",
            }}
          >
            Back
          </RButton>
          <RButton
            onClick={handleNext}
            danger
            style={{
              width: "180px",
              height: "50px",
              borderRadius: "25px",
            }}
          >
            Continue
          </RButton>
        </div>
      </div>
    </div>
  );
};

export default FinancialHealthPlanAssets;