"use client";
import React, { useState } from "react";
import NetWorthStepBase from "./netWorthStepBase";
import { UseFormReturn } from "react-hook-form";
import Box from "@mui/material/Box";
import { formatPrice } from "@/utils/formatPrice";
import { useCalculatorSection } from "@/hooks/useCalculatorSection";
import { CalculatorSection } from "../CalculatorSection";
import { RoundedTextField } from "../../input/Input";

interface NetWorthLiabilitiesProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<any>;
}

const NetWorthLiabilities: React.FC<NetWorthLiabilitiesProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const [expandedPanel, setExpandedPanel] = useState<string | null>(null);

  const handleAccordionToggle = (panel: string) => {
    setExpandedPanel(expandedPanel === panel ? null : panel);
  };

  // 1. Mortgage
  const mortgageSection = useCalculatorSection({
    storageKey: "mortgage",
    initialFormValues: { lender: "", amount: "" },
    validate: (form) => !!form.lender.trim() && !!form.amount.trim(),
  });

  // 2. Personal Loans / Borrowed Money
  const borrowedMoneySection = useCalculatorSection({
    storageKey: "borrowedMoney",
    initialFormValues: { lenderName: "", amount: "" },
    validate: (form) => !!form.lenderName.trim() && !!form.amount.trim(),
  });

  // 3. Credit Card Debt / Goods
  const creditGoodsSection = useCalculatorSection({
    storageKey: "goodsBoughtOnCredit",
    initialFormValues: { vendor: "", amount: "" },
    validate: (form) => !!form.vendor.trim() && !!form.amount.trim(),
  });

  // 4. Taxes
  const taxesSection = useCalculatorSection({
    storageKey: "taxesDue",
    initialFormValues: { description: "", amount: "" },
    validate: (form) => !!form.amount.trim(),
  });

  // 5. Other Bills
  const otherBillsSection = useCalculatorSection({
    storageKey: "otherBills",
    initialFormValues: { description: "", amount: "" },
    validate: (form) => !!form.amount.trim(),
  });

  return (
    <NetWorthStepBase
      title="Liabilities"
      illustration="/assets/images/networthReal.jpeg"
      handleNext={handleNext}
      handleBack={handleBack}
    >
      <Box sx={{ width: "100%", color: "#272727" }}>
        {/* Mortgage */}
        <CalculatorSection
          title="Mortgage Loans"
          panelId="mortgage"
          expanded={expandedPanel === "mortgage"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (mortgageSection.handleUpdate()) {
                methods.setValue("mort_lender", "");
                methods.setValue("mort_amount", "");
                setExpandedPanel(null);
            }
          }}
          data={mortgageSection.data}
          onDelete={mortgageSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.lender}
        >
          <RoundedTextField
            name="mort_lender"
            label="Lender Name *"
            control={methods.control}
            forminput
            value={mortgageSection.formValues.lender}
            onChange={(e) => mortgageSection.handleInputChange("lender", e.target.value)}
          />
          <RoundedTextField
            name="mort_amount"
            label="Outstanding Balance *"
            placeholder={formatPrice(50000000)}
            control={methods.control}
            isAmount
            forminput
            value={mortgageSection.formValues.amount}
            onChange={(e) => mortgageSection.handleInputChange("amount", e.target.value)}
          />
        </CalculatorSection>

        {/* Personal Loans / Borrowed Money */}
        <CalculatorSection
          title="Personal Loans / Borrowed Money"
          panelId="personal-loans"
          expanded={expandedPanel === "personal-loans"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (borrowedMoneySection.handleUpdate()) {
                methods.setValue("bl_lender", "");
                methods.setValue("bl_amount", "");
                setExpandedPanel(null);
            }
          }}
          data={borrowedMoneySection.data}
          onDelete={borrowedMoneySection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.lenderName}
        >
          <RoundedTextField
            name="bl_lender"
            label="Lender Name *"
            control={methods.control}
            forminput
            value={borrowedMoneySection.formValues.lenderName}
            onChange={(e) => borrowedMoneySection.handleInputChange("lenderName", e.target.value)}
          />
          <RoundedTextField
            name="bl_amount"
            label="Amount Owed *"
            placeholder={formatPrice(500000)}
            control={methods.control}
            isAmount
            forminput
            value={borrowedMoneySection.formValues.amount}
            onChange={(e) => borrowedMoneySection.handleInputChange("amount", e.target.value)}
          />
        </CalculatorSection>

        {/* Credit Debt */}
        <CalculatorSection
          title="Credit Card / Goods on Credit"
          panelId="credit"
          expanded={expandedPanel === "credit"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (creditGoodsSection.handleUpdate()) {
                methods.setValue("credit_vendor", "");
                methods.setValue("credit_amount", "");
                setExpandedPanel(null);
            }
          }}
          data={creditGoodsSection.data}
          onDelete={creditGoodsSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.vendor}
        >
          <RoundedTextField
            name="credit_vendor"
            label="Vendor/Bank *"
            control={methods.control}
            forminput
            value={creditGoodsSection.formValues.vendor}
            onChange={(e) => creditGoodsSection.handleInputChange("vendor", e.target.value)}
          />
          <RoundedTextField
            name="credit_amount"
            label="Outstanding Amount *"
            placeholder={formatPrice(250000)}
            control={methods.control}
            isAmount
            forminput
            value={creditGoodsSection.formValues.amount}
            onChange={(e) => creditGoodsSection.handleInputChange("amount", e.target.value)}
          />
        </CalculatorSection>

        {/* Taxes */}
        <CalculatorSection
          title="Tax Liabilities"
          panelId="taxes"
          expanded={expandedPanel === "taxes"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (taxesSection.handleUpdate()) {
                methods.setValue("tax_desc", "");
                methods.setValue("tax_amount", "");
                setExpandedPanel(null);
            }
          }}
          data={taxesSection.data}
          onDelete={taxesSection.handleDelete}
          itemAmountKey="amount"
          itemTitle="Tax Due"
        >
          <RoundedTextField
            name="tax_desc"
            label="Description"
            control={methods.control}
            forminput
            value={taxesSection.formValues.description}
            onChange={(e) => taxesSection.handleInputChange("description", e.target.value)}
          />
          <RoundedTextField
            name="tax_amount"
            label="Amount *"
            placeholder={formatPrice(100000)}
            control={methods.control}
            isAmount
            forminput
            value={taxesSection.formValues.amount}
            onChange={(e) => taxesSection.handleInputChange("amount", e.target.value)}
          />
        </CalculatorSection>

        {/* Other Bills */}
        <CalculatorSection
          title="Other Unpaid Bills"
          panelId="bills"
          expanded={expandedPanel === "bills"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (otherBillsSection.handleUpdate()) {
                methods.setValue("bill_desc", "");
                methods.setValue("bill_amount", "");
                setExpandedPanel(null);
            }
          }}
          data={otherBillsSection.data}
          onDelete={otherBillsSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.description || "Bill"}
        >
          <RoundedTextField
            name="bill_desc"
            label="Description"
            control={methods.control}
            forminput
            value={otherBillsSection.formValues.description}
            onChange={(e) => otherBillsSection.handleInputChange("description", e.target.value)}
          />
          <RoundedTextField
            name="bill_amount"
            label="Amount Owed *"
            placeholder={formatPrice(50000)}
            control={methods.control}
            isAmount
            forminput
            value={otherBillsSection.formValues.amount}
            onChange={(e) => otherBillsSection.handleInputChange("amount", e.target.value)}
          />
        </CalculatorSection>
      </Box>
    </NetWorthStepBase>
  );
};

export default NetWorthLiabilities;
