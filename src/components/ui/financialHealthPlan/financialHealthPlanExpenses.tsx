"use client";
import React, { useState } from "react";
import { UseFormReturn, Control, UseFormWatch, Path } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "../../nav/Button";
import Image from "next/image";
import { formatNumberWithCommas } from "@/utils/numberFormatting";
import { Add, Remove } from "@mui/icons-material";
import { FinancialHealthFormValues } from "@/types/calculator";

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
      <h4 className="text-[16px] font-semibold text-[#272727] mb-3">{label}</h4>
      <div className="flex gap-6 mb-3">
        <div className="flex-1">
          <RoundedTextField
            name={actualName}
            label="Actual amount"
            control={control}
            isAmount
            variant="big"
            placeholder="₦ 0"
          />
        </div>
        <div className="flex-1">
          <RoundedTextField
            name={budgetName}
            label="Budget amount"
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
        className="w-full flex items-center justify-between py-4 px-4 bg-white border border-transparent hover:border-[#000000] transition-all duration-300 rounded-xl"
      >
        <span className="text-[16px] font-bold text-[#272727] uppercase tracking-wider">
          {title}
        </span>
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#BF0401] bg-opacity-10 text-[#BF0401]">
          {isOpen ? <Remove fontSize="small" /> : <Add fontSize="small" />}
        </div>
      </button>
      {isOpen && (
        <div className="p-6 bg-white border border-[#E0E0E0] rounded-2xl mt-2 mb-4 mx-1 shadow-sm">
          {children}
        </div>
      )}
    </div>
  );
};

interface FinancialHealthPlanExpensesProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const FinancialHealthPlanExpenses: React.FC<
  FinancialHealthPlanExpensesProps
> = ({ handleNext, handleBack, methods }) => {
  const { control, watch } = methods;
  const [openCategory, setOpenCategory] = useState<string | null>("HOUSING");

  const categories: {
    title: string;
    items: {
      label: string;
      actualPrefix: string;
    }[];
  }[] = [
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
    <div className="flex flex-row w-full w-full max-w-5xl mx-auto py-[40px] gap-12 items-start justify-center">
      {/* Left Illustration */}
      <div className="w-[450px] shrink-0 sticky top-10">
        <Image
          width={400}
          height={350}
          src="https://res.cloudinary.com/dakj5jauf/image/upload/v1777882969/Gemini_Generated_Image_nm1zw6nm1zw6nm1z_rua9r3.png"
          alt="Income Calculation"
          className="max-w-[450px] lg:w-[800px] mb-9 rounded-xl"
        />
      </div>

      {/* Right Content */}
      <div className="flex-1 max-w-[600px]">
        <div className="flex items-center gap-2 mb-8">
          <h2 className="text-[28px] font-bold text-[#BF0401]">
            Input your monthly expenses
          </h2>
          <div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-[10px] text-gray-500 cursor-help">
            i
          </div>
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
                  actualName={`${item.actualPrefix}Actual` as Path<FinancialHealthFormValues>}
                  budgetName={`${item.actualPrefix}Budget` as Path<FinancialHealthFormValues>}
                  control={control}
                  watch={watch}
                />
              ))}
            </Category>
          ))}
        </div>

        <div className="flex gap-4 mt-12 pb-10">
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
            Show result
          </RButton>
        </div>
      </div>
    </div>
  );
};

export default FinancialHealthPlanExpenses;
