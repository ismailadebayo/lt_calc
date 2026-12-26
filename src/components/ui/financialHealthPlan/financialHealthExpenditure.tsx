"use client";
import React from "react";
import { UseFormReturn } from "react-hook-form";
import { RoundedTextField } from "@/components/input/Input";
import { RButton } from "../../nav/Button";
import { FinancialHealthFormValues } from "@/types/calculator";

interface FinancialHealthExpenditureProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const FinancialHealthExpenditure: React.FC<FinancialHealthExpenditureProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const { control } = methods;

  const sections = [
    {
      title: "Housing",
      fields: [
        { name: "housing_mortgage_rent", label: "Mortgage or Rent" },
        { name: "housing_repairs", label: "Home Repairs and Improvement" },
      ],
    },
    {
      title: "Utilities",
      fields: [
        { name: "utilities_energy_water", label: "Electricity, Diesel, Gas and Water" },
        { name: "utilities_phone", label: "Telephone" },
      ],
    },
    {
      title: "Food",
      fields: [
        { name: "food_groceries", label: "Home, Provisions and Groceries" },
        { name: "food_outing", label: "Eating out, Lunch and Snacks" },
      ],
    },
    {
      title: "Family",
      fields: [
        { name: "family_education", label: "Child Education (Tuition fees...etc)" },
        { name: "family_support", label: "Child Support/Alimony" },
        { name: "family_help", label: "Day Care, Nanny, Househelp" },
      ],
    },
    {
      title: "Health",
      fields: [
        { name: "health_medical", label: "Medical Expenses (Medical and Dental)" },
        { name: "health_fitness", label: "Fitness (Yoga Massage, Gym)" },
      ],
    },
    {
      title: "Transport",
      fields: [
        { name: "transport_loan", label: "Car Loan Repayments" },
        { name: "transport_running", label: "Car Petrol, Car Repairs, Bus T.Fare" },
      ],
    },
    {
      title: "Debts",
      fields: [
        { name: "debts_credit_cards", label: "Credit Cards, Student Loans" },
        { name: "debts_other", label: "Other Loans" },
      ],
    },
    {
      title: "Fun / Play",
      fields: [
        { name: "fun_media", label: "Cable TV/Video/Movies" },
        { name: "fun_hobbies", label: "Hobbies, Vacation, Pets" },
      ],
    },
    {
      title: "Others",
      fields: [
        { name: "others_personal", label: "Clothing, Hair, Make-up, Toiletries" },
        { name: "others_misc", label: "Other Expenses" },
      ],
    },
  ];

  return (
    <div className="flex flex-col w-full max-w-[1000px] py-[40px] items-center justify-center px-4">
      <h2 className="text-[28px] font-bold text-[#BF0401] mb-8 text-center">
        Monthly Expenditure Breakdown
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {sections.map((section) => (
          <div key={section.title} className="bg-white p-6 rounded-[30px] shadow-sm border border-[#F0F0F0]">
            <h3 className="text-[18px] font-bold text-[#272727] mb-6 uppercase tracking-wider">
              {section.title}
            </h3>
            <div className="space-y-4">
              {section.fields.map((field) => (
                <RoundedTextField
                  key={field.name}
                  name={field.name as any}
                  label={field.label}
                  control={control}
                  isAmount
                  variant="medium"
                  placeholder="₦ 0"
                />
              ))}
            </div>
          </div>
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
            width: "160px",
            height: "50px",
            borderRadius: "25px",
          }}
        >
          Next
        </RButton>
      </div>
    </div>
  );
};

export default FinancialHealthExpenditure;
