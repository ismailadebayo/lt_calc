"use client";
import React, { useState } from "react";
import { RoundedTextField } from "../../input/Input";
import { UseFormReturn } from "react-hook-form";
import Box from "@mui/material/Box";
import { formatPrice } from "@/utils/formatPrice";
import NetWorthStepBase from "./netWorthStepBase";
import { useCalculatorSection } from "@/hooks/useCalculatorSection";
import { CalculatorSection } from "../CalculatorSection";

interface NetWorthCashProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<any>;
}

const NetWorthCash: React.FC<NetWorthCashProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const [expandedPanel, setExpandedPanel] = useState<string | null>(null);

  const handleAccordionToggle = (panel: string) => {
    setExpandedPanel(expandedPanel === panel ? null : panel);
  };

  // 1. Cash in Hand
  const cashSection = useCalculatorSection({
    storageKey: "netWorth_cashInHand",
    initialFormValues: { amount: "" },
    validate: (form) => !!form.amount.trim(),
  });

  // 2. Cash in Bank
  const bankSection = useCalculatorSection({
    storageKey: "netWorth_cashInBank",
    initialFormValues: {
      bankName: "",
      description: "",
      valueDate: "",
      amount: "",
      bankBranch: "",
    },
    validate: (form) => !!form.bankName.trim() && !!form.amount.trim(),
  });

  // 3. Deposit for some future purpose
  const futureSection = useCalculatorSection({
    storageKey: "netWorth_futureDeposits",
    initialFormValues: {
      bankName: "",
      description: "",
      depositDate: "",
      amount: "",
      location: "",
    },
    validate: (form) => !!form.bankName.trim() && !!form.amount.trim(),
  });

  // 4. Amounts given out as loans
  const loanSection = useCalculatorSection({
    storageKey: "netWorth_loansGiven",
    initialFormValues: {
      beneficiary: "",
      memo: "",
      loanDate: "",
      amount: "",
      address: "",
    },
    validate: (form) => !!form.beneficiary.trim() && !!form.amount.trim(),
  });

  return (
    <NetWorthStepBase
      title="Cash"
      illustration="https://res.cloudinary.com/dakj5jauf/image/upload/v1778396453/5a3fd0ee-a6d9-42d6-b474-5f0b93cf7808_amjvxu.jpg"
      handleNext={handleNext}
      handleBack={handleBack}
    >
      <Box sx={{ width: "100%", color: "#272727" }}>
        {/* PANEL 1: Cash in hand */}
        <CalculatorSection
          title="Cash in hand"
          panelId="panel1"
          expanded={expandedPanel === "panel1"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (cashSection.handleUpdate()) {
              methods.setValue("cash_amount", "");
              setExpandedPanel(null);
            }
          }}
          data={cashSection.data}
          onDelete={cashSection.handleDelete}
          itemAmountKey="amount"
          itemTitle="Cash in hand"
        >
          <RoundedTextField
            name="cash_amount"
            label="Amount"
            placeholder={formatPrice(100000)}
            control={methods.control}
            isAmount
            forminput
            value={cashSection.formValues.amount}
            onChange={(e) =>
              cashSection.handleInputChange("amount", e.target.value)
            }
          />
        </CalculatorSection>

        {/* PANEL 2: Cash in bank */}
        <CalculatorSection
          title="Cash in bank"
          panelId="panel2"
          expanded={expandedPanel === "panel2"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (bankSection.handleUpdate()) {
              methods.setValue("bank_bankName", "");
              methods.setValue("bank_description", "");
              methods.setValue("bank_valueDate", "");
              methods.setValue("bank_amount", "");
              methods.setValue("bank_bankBranch", "");
              setExpandedPanel(null);
            }
          }}
          data={bankSection.data}
          onDelete={bankSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.bankName}
        >
          <RoundedTextField
            name="bank_bankName"
            label="Bank Name *"
            placeholder="Jonathan"
            control={methods.control}
            forminput
            value={bankSection.formValues.bankName}
            onChange={(e) =>
              bankSection.handleInputChange("bankName", e.target.value)
            }
          />
          <RoundedTextField
            name="bank_description"
            label="Description"
            placeholder="Doe"
            control={methods.control}
            forminput
            value={bankSection.formValues.description}
            onChange={(e) =>
              bankSection.handleInputChange("description", e.target.value)
            }
          />
          <div className="flex w-full justify-between gap-4">
            <div className="flex-1">
              <RoundedTextField
                name="bank_valueDate"
                label="Value Date"
                type="date"
                control={methods.control}
                forminput
                value={bankSection.formValues.valueDate}
                onChange={(e) =>
                  bankSection.handleInputChange("valueDate", e.target.value)
                }
              />
            </div>
            <div className="flex-1">
              <RoundedTextField
                name="bank_amount"
                label="Amount"
                placeholder={formatPrice(5000)}
                control={methods.control}
                isAmount
                forminput
                value={bankSection.formValues.amount}
                onChange={(e) =>
                  bankSection.handleInputChange("amount", e.target.value)
                }
              />
            </div>
          </div>
          <RoundedTextField
            name="bank_bankBranch"
            label="Bank Branch"
            placeholder="Doe"
            control={methods.control}
            forminput
            value={bankSection.formValues.bankBranch}
            onChange={(e) =>
              bankSection.handleInputChange("bankBranch", e.target.value)
            }
          />
        </CalculatorSection>

        {/* PANEL 3: Deposit for some future purpose */}
        <CalculatorSection
          title="Deposit for some future purpose"
          subtitle="(eg House, vehicle, Hajj etc)"
          panelId="panel3"
          expanded={expandedPanel === "panel3"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (futureSection.handleUpdate()) {
              methods.setValue("future_bankName", "");
              methods.setValue("future_description", "");
              methods.setValue("future_depositDate", "");
              methods.setValue("future_amount", "");
              methods.setValue("future_location", "");
              setExpandedPanel(null);
            }
          }}
          data={futureSection.data}
          onDelete={futureSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.bankName}
        >
          <RoundedTextField
            name="future_bankName"
            label="Bank Name *"
            placeholder="Jonathan"
            control={methods.control}
            forminput
            value={futureSection.formValues.bankName}
            onChange={(e) =>
              futureSection.handleInputChange("bankName", e.target.value)
            }
          />
          <RoundedTextField
            name="future_description"
            label="Description"
            placeholder="Doe"
            control={methods.control}
            forminput
            value={futureSection.formValues.description}
            onChange={(e) =>
              futureSection.handleInputChange("description", e.target.value)
            }
          />
          <div className="flex w-full justify-between gap-4">
            <div className="flex-1">
              <RoundedTextField
                name="future_depositDate"
                label="Date Deposited"
                type="date"
                control={methods.control}
                forminput
                value={futureSection.formValues.depositDate}
                onChange={(e) =>
                  futureSection.handleInputChange("depositDate", e.target.value)
                }
              />
            </div>
            <div className="flex-1">
              <RoundedTextField
                name="future_amount"
                label="Amount"
                placeholder={formatPrice(5000)}
                control={methods.control}
                isAmount
                forminput
                value={futureSection.formValues.amount}
                onChange={(e) =>
                  futureSection.handleInputChange("amount", e.target.value)
                }
              />
            </div>
          </div>
          <RoundedTextField
            name="future_location"
            label="Location"
            placeholder="Doe"
            control={methods.control}
            forminput
            value={futureSection.formValues.location}
            onChange={(e) =>
              futureSection.handleInputChange("location", e.target.value)
            }
          />
        </CalculatorSection>

        {/* PANEL 4: Amounts given out as loans */}
        <CalculatorSection
          title="Amounts given out as loans"
          panelId="panel4"
          expanded={expandedPanel === "panel4"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (loanSection.handleUpdate()) {
              methods.setValue("loan_beneficiary", "");
              methods.setValue("loan_memo", "");
              methods.setValue("loan_loanDate", "");
              methods.setValue("loan_amount", "");
              methods.setValue("loan_address", "");
              setExpandedPanel(null);
            }
          }}
          data={loanSection.data}
          onDelete={loanSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.beneficiary}
        >
          <RoundedTextField
            name="loan_beneficiary"
            label="Beneficiary *"
            placeholder="Jonathan"
            control={methods.control}
            forminput
            value={loanSection.formValues.beneficiary}
            onChange={(e) =>
              loanSection.handleInputChange("beneficiary", e.target.value)
            }
          />
          <RoundedTextField
            name="loan_memo"
            label="Memo"
            placeholder="Doe"
            control={methods.control}
            forminput
            value={loanSection.formValues.memo}
            onChange={(e) =>
              loanSection.handleInputChange("memo", e.target.value)
            }
          />
          <div className="flex w-full justify-between gap-4">
            <div className="flex-1">
              <RoundedTextField
                name="loan_loanDate"
                label="Date of loan"
                type="date"
                control={methods.control}
                forminput
                value={loanSection.formValues.loanDate}
                onChange={(e) =>
                  loanSection.handleInputChange("loanDate", e.target.value)
                }
              />
            </div>
            <div className="flex-1">
              <RoundedTextField
                name="loan_amount"
                label="Amount"
                placeholder={formatPrice(5000)}
                control={methods.control}
                isAmount
                forminput
                value={loanSection.formValues.amount}
                onChange={(e) =>
                  loanSection.handleInputChange("amount", e.target.value)
                }
              />
            </div>
          </div>
          <RoundedTextField
            name="loan_address"
            label="Beneficiary's Address"
            placeholder="Doe"
            control={methods.control}
            forminput
            value={loanSection.formValues.address}
            onChange={(e) =>
              loanSection.handleInputChange("address", e.target.value)
            }
          />
        </CalculatorSection>
      </Box>
    </NetWorthStepBase>
  );
};

export default NetWorthCash;
