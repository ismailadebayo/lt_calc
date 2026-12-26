"use client";
import React, { useState } from "react";
import { UseFormReturn, Control, UseFormWatch } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "@/components/nav/Button";
import Image from "next/image";
import { formatNumberWithCommas } from "@/utils/numberFormatting";
import { Add, Remove } from "@mui/icons-material";
import { FinancialHealthFormValues } from "@/types/calculator";
import { Path } from "react-hook-form";

interface ExpenseItemProps {
  label: string;
  actualName: Path<FinancialHealthFormValues>;
  budgetName: Path<FinancialHealthFormValues>;
  control: Control<FinancialHealthFormValues>;
  watch: UseFormWatch<FinancialHealthFormValues>;
}

const ExpenseItem: React.FC<ExpenseItemProps> = ({
  label,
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
      <h4 className="text-[14px] font-semibold text-[#272727] mb-2">{label}</h4>
      <div className="flex flex-col gap-3 mb-3">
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
      <div className="border-t border-[#E0E0E0] pt-2">
        <p className="text-[10px] text-[#505050]">Difference</p>
        <p className="text-[16px] font-bold text-[#272727]">
          ₦ {formatNumberWithCommas(difference.toFixed(2))}
        </p>
      </div>
    </div>
  );
};

interface CategoryProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const Category: React.FC<CategoryProps> = ({
  title,
  isOpen,
  onToggle,
  children,
}) => {
  return (
    <div className="mb-2 border-b border-[#F0F0F0] last:border-0 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 px-4 bg-white border border-transparent hover:border-[#000000] transition-all duration-300 rounded-xl mb-1"
      >
        <span className="text-[14px] font-bold text-[#272727] uppercase tracking-wider">
          {title}
        </span>
        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#BF0401] bg-opacity-10 text-[#BF0401]">
          {isOpen ? <Remove fontSize="inherit" /> : <Add fontSize="inherit" />}
        </div>
      </button>
      {isOpen && (
        <div className="p-4 bg-white border border-[#E0E0E0] rounded-2xl mb-4 shadow-sm">
          {children}
        </div>
      )}
    </div>
  );
};

interface MobileFinancialHealthPlanExpensesProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const MobileFinancialHealthPlanExpenses: React.FC<
  MobileFinancialHealthPlanExpensesProps
> = ({ handleNext, handleBack, methods }) => {
  const { control, watch } = methods;
  const [openCategory, setOpenCategory] = useState<string | null>("HOUSING");

  const categories = [
    {
      title: "HOUSING",
      items: [
        { label: "Mortgage or Rent", actualPrefix: "housingMortgage" },
        {
          label: "Home Repairs and Improvement",
          actualPrefix: "housingRepairs",
        },
      ],
    },
    {
      title: "UTILITIES",
      items: [
        { label: "Electricity, Water, Gas, etc.", actualPrefix: "utilities" },
      ],
    },
    {
      title: "FOOD",
      items: [{ label: "Groceries and Dining Out", actualPrefix: "food" }],
    },
    {
      title: "FAMILY",
      items: [{ label: "Childcare, Support, etc.", actualPrefix: "family" }],
    },
    {
      title: "HEALTH",
      items: [
        { label: "Medical bills, Insurance, etc.", actualPrefix: "health" },
      ],
    },
    {
      title: "TRANSPORT",
      items: [
        {
          label: "Fuel, Maintenance, Public transport",
          actualPrefix: "transport",
        },
      ],
    },
    {
      title: "DEBTS",
      items: [{ label: "Loans, Credit cards, etc.", actualPrefix: "debts" }],
    },
    {
      title: "FUN/PLAY",
      items: [{ label: "Entertainment, Hobbies, etc.", actualPrefix: "fun" }],
    },
    {
      title: "OTHERS",
      items: [{ label: "Miscellaneous", actualPrefix: "others" }],
    },
  ];

  return (
    <div className="flex flex-col w-full pb-10">
      <div className="mb-6">
        <div className="max-w-[400px] flex items-center justify-center rounded-2xl bg-white shadow-sm overflow-hidden mb-6 mx-auto">
          <Image
            width={400}
            height={150}
            src="https://res.cloudinary.com/dakj5jauf/image/upload/v1777882969/Gemini_Generated_Image_nm1zw6nm1zw6nm1z_rua9r3.png"
            alt="Income Calculation"
            className="w-full object-contain"
          />
        </div>
        <h2 className="text-[18px] font-bold text-[#BF0401] mb-2 text-center flex items-center justify-center gap-1">
          Input your monthly expenses
          <span className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center text-[8px] text-gray-500">
            i
          </span>
        </h2>
      </div>

      <div className="space-y-1">
        {categories.map((cat) => (
          <Category
            key={cat.title}
            title={cat.title}
            isOpen={openCategory === cat.title}
            onToggle={() =>
              setOpenCategory(openCategory === cat.title ? null : cat.title)
            }
          >
            {cat.items.map((item) => (
              <ExpenseItem
                key={item.label}
                label={item.label}
                actualName={
                  `${item.actualPrefix}Actual` as Path<FinancialHealthFormValues>
                }
                budgetName={
                  `${item.actualPrefix}Budget` as Path<FinancialHealthFormValues>
                }
                control={control}
                watch={watch}
              />
            ))}
          </Category>
        ))}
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
          Show result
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

export default MobileFinancialHealthPlanExpenses;
