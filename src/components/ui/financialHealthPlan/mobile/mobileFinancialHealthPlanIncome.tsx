"use client";
import React from "react";
import { UseFormReturn, Control, UseFormWatch } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "@/components/nav/Button";
import Image from "next/image";
import { formatNumberWithCommas } from "@/utils/numberFormatting";
import { FinancialHealthFormValues } from "@/types/calculator";
import { Path } from "react-hook-form";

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
    <div className="mb-8 w-full bg-white p-4 rounded-2xl shadow-sm">
      <div className="mb-4">
        <h3 className="text-[16px] font-semibold text-[#272727]">{label}</h3>
        {subtext && (
          <p className="text-[11px] text-[#505050] font-light mt-1">
            {subtext}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-4 mb-4">
        <RoundedTextField
          name={actualName}
          label="Actual amount"
          control={control}
          isAmount
          variant="big"
          placeholder="₦ 0"
          style={{ width: "100%" }}
        />
        <RoundedTextField
          name={budgetName}
          label="Budget amount"
          control={control}
          isAmount
          variant="big"
          placeholder="₦ 0"
          style={{ width: "100%" }}
        />
      </div>
      <div className="border-t border-[#F0F0F0] pt-3">
        <p className="text-[10px] text-[#505050]">Difference</p>
        <p className="text-[18px] font-bold text-[#272727]">
          ₦ {formatNumberWithCommas(difference.toFixed(2))}
        </p>
      </div>
    </div>
  );
};

interface MobileFinancialHealthPlanIncomeProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const MobileFinancialHealthPlanIncome: React.FC<
  MobileFinancialHealthPlanIncomeProps
> = ({ handleNext, handleBack, methods }) => {
  const { control, watch } = methods;

  return (
    <div className="flex flex-col w-full pb-10">
      <div className="mb-6">
        <div className="max-w-[400px] flex items-center justify-center rounded-2xl bg-white shadow-sm overflow-hidden mb-6 mx-auto">
          <Image
            width={400}
            height={150}
            src="/assets/images/FinancialHealthReal.jpeg"
            alt="Income Calculation"
            className="w-full object-contain"
          />
        </div>
        <h2 className="text-[20px] font-bold text-[#BF0401] mb-2 leading-tight text-center">
          Enter your monthly income after tax
        </h2>
      </div>

      <div className="space-y-4">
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
          subtext="(E.g. Equity, mutual funds, rental incomes)"
          actualName="investmentIncomeActual"
          budgetName="investmentIncomeBudget"
          control={control}
          watch={watch}
        />
        <IncomeItem
          label="Other Income"
          subtext="(E.g. Gifts, support incomes)"
          actualName="otherIncomeActual"
          budgetName="otherIncomeBudget"
          control={control}
          watch={watch}
        />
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
          Next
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

export default MobileFinancialHealthPlanIncome;
