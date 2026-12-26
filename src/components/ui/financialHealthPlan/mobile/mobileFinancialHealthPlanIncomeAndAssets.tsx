"use client";
import React from "react";
import { UseFormReturn, Control, UseFormWatch, Path } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "@/components/nav/Button";
import Image from "next/image";
import { formatNumberWithCommas } from "@/utils/numberFormatting";
import { FinancialHealthFormValues } from "@/types/calculator";

interface IncomeItemProps {
  label: string;
  subtext?: string;
  actualName: Path<FinancialHealthFormValues>;
  budgetName: Path<FinancialHealthFormValues>;
  control: Control<FinancialHealthFormValues>;
  watch: UseFormWatch<FinancialHealthFormValues>;
}

const IncomeItem: React.FC<IncomeItemProps> = ({
  label,
  subtext,
  actualName,
  budgetName,
  control,
  watch,
}) => {
  const actualValue = watch(actualName) || "0";
  const budgetValue = watch(budgetName) || "0";
  const difference = Number(actualValue) - Number(budgetValue);

  return (
    <div className="mb-6 w-full last:mb-0">
      <h4 className="text-[16px] font-semibold text-[#272727] mb-3">{label}</h4>
      {subtext && (
        <p className="text-[12px] text-[#505050] mb-2">{subtext}</p>
      )}
      <div className="flex gap-3 mb-3">
        <div className="flex-1">
          <RoundedTextField
            name={actualName}
            label="Actual"
            control={control}
            isAmount
            variant="big"
            placeholder="₦ 0"
          />
        </div>
        <div className="flex-1">
          <RoundedTextField
            name={budgetName}
            label="Budget"
            control={control}
            isAmount
            variant="big"
            placeholder="₦ 0"
          />
        </div>
      </div>
      <div className="border-t border-[#E0E0E0] pt-2">
        <p className="text-[10px] text-[#505050] mb-0.5">Difference</p>
        <p className="text-[18px] font-bold text-[#272727]">
          ₦ {formatNumberWithCommas(difference.toFixed(2))}
        </p>
      </div>
    </div>
  );
};

interface MobileFinancialHealthPlanIncomeAndAssetsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const MobileFinancialHealthPlanIncomeAndAssets: React.FC<
  MobileFinancialHealthPlanIncomeAndAssetsProps
> = ({ handleNext, handleBack, methods }) => {
  const { control, watch } = methods;

  return (
    <div className="flex flex-col w-full pb-10 px-4">
      {/* Illustration */}
      <div className="w-full h-[180px] flex items-center justify-center rounded-2xl bg-white shadow-sm overflow-hidden p-6 mb-8">
        <Image
          width={120}
          height={120}
          src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2Fe653ecbc815d415598623669aded6a8f?format=webp&width=800&height=1200"
          alt="Income"
          className="object-contain"
        />
      </div>

      {/* Income Section */}
      <div>
        <h2 className="text-[18px] font-bold text-[#BF0401] mb-4">
          Monthly Income (After Tax)
        </h2>

        <div className="space-y-2">
          <IncomeItem
            label="Wages and Bonuses"
            actualName="wagesActual"
            budgetName="wagesBudget"
            control={control}
            watch={watch}
          />
          <IncomeItem
            label="Fixed Return Income"
            subtext="(E.g. fixed deposit, term deposit)"
            actualName="fixedReturnActual"
            budgetName="fixedReturnBudget"
            control={control}
            watch={watch}
          />
          <IncomeItem
            label="Investment Income"
            subtext="(E.g. Equity, mutual funds, rental)"
            actualName="investmentIncomeActual"
            budgetName="investmentIncomeBudget"
            control={control}
            watch={watch}
          />
          <IncomeItem
            label="Other Income"
            subtext="(E.g. Gifts, support)"
            actualName="otherIncomeActual"
            budgetName="otherIncomeBudget"
            control={control}
            watch={watch}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-10">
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

export default MobileFinancialHealthPlanIncomeAndAssets;
