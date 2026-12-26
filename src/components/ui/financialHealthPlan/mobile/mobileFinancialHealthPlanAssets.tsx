"use client";
import React from "react";
import { UseFormReturn } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "@/components/nav/Button";
import Image from "next/image";
import { FinancialHealthFormValues } from "@/types/calculator";

interface MobileFinancialHealthPlanAssetsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const MobileFinancialHealthPlanAssets: React.FC<
  MobileFinancialHealthPlanAssetsProps
> = ({ handleNext, handleBack, methods }) => {
  const { control } = methods;

  return (
    <div className="flex flex-col w-full pb-10">
      <div className="mb-6">
        <div className="w-full h-[180px] flex items-center justify-center rounded-2xl bg-white shadow-sm overflow-hidden p-6 mb-6">
          <Image
            width={120}
            height={120}
            src="/assets/images/FinancialHealthPlanHero.png"
            alt="Financial Assets"
            className="object-contain"
          />
        </div>
        <h2 className="text-[18px] font-bold text-[#BF0401] mb-2 text-center flex items-center justify-center gap-1">
          Your Financial Overview
          <span className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center text-[8px] text-gray-500">
            i
          </span>
        </h2>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
          <h3 className="text-[16px] font-semibold text-[#272727] mb-4">
            Assets & Savings
          </h3>
          <div className="space-y-4">
            <RoundedTextField
              name="totalSavings"
              label="Total Savings"
              control={control}
              isAmount
              variant="big"
              placeholder="₦ 0"
              style={{ width: "100%" }}
            />
            <RoundedTextField
              name="totalInvestments"
              label="Total Investments"
              control={control}
              isAmount
              variant="big"
              placeholder="₦ 0"
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
          <h3 className="text-[16px] font-semibold text-[#272727] mb-4">
            Debts & Liabilities
          </h3>
          <RoundedTextField
            name="totalDebt"
            label="Total Debt"
            control={control}
            isAmount
            variant="big"
            placeholder="₦ 0"
            style={{ width: "100%" }}
          />
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
          <h3 className="text-[16px] font-semibold text-[#272727] mb-4">
            Emergency Fund
          </h3>
          <RoundedTextField
            name="emergencyFundMonths"
            label="Months of expenses covered"
            control={control}
            variant="big"
            placeholder="0"
            style={{ width: "100%" }}
            // helperText="How long could you survive without income?"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-8">
        <RButton
          onClick={handleNext}
          fullWidth
          style={{
            height: "50px",
            borderRadius: "25px",
            backgroundColor: "#BF0401",
          }}
        >
          Continue
        </RButton>
        <RButton
          onClick={handleBack}
          variant="outlined"
          fullWidth
          danger
          style={{
            height: "50px",
            borderRadius: "25px",
            backgroundColor: "#FFF",
          }}
        >
          Back
        </RButton>
      </div>
    </div>
  );
};

export default MobileFinancialHealthPlanAssets;