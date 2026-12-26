"use client";
import React, { useState } from "react";
import NetWorthStepBase from "./netWorthStepBase";
import { UseFormReturn } from "react-hook-form";
import Box from "@mui/material/Box";
import { formatPrice } from "@/utils/formatPrice";
import { useCalculatorSection } from "@/hooks/useCalculatorSection";
import { CalculatorSection } from "../CalculatorSection";
import { RoundedTextField } from "../../input/Input";

interface NetWorthInvestmentsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<any>;
}

const NetWorthInvestments: React.FC<NetWorthInvestmentsProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const [expandedPanel, setExpandedPanel] = useState<string | null>(null);

  const handleAccordionToggle = (panel: string) => {
    setExpandedPanel(expandedPanel === panel ? null : panel);
  };

  // 1. Stocks and Equities
  const sharesSection = useCalculatorSection({
    storageKey: "shares",
    initialFormValues: { name: "", amount: "" },
    validate: (form) => !!form.name.trim() && !!form.amount.trim(),
  });

  // 2. Mutual Funds
  const mutualFundsSection = useCalculatorSection({
    storageKey: "mutualFunds",
    initialFormValues: { name: "", amount: "" },
    validate: (form) => !!form.name.trim() && !!form.amount.trim(),
  });

  // 3. Real Estate Investments
  const realEstateSection = useCalculatorSection({
    storageKey: "realEstateProperties",
    initialFormValues: { name: "", value: "" },
    validate: (form) => !!form.name.trim() && !!form.value.trim(),
  });

  // 4. RSA / Pensions
  const pensionsSection = useCalculatorSection({
    storageKey: "pensions",
    initialFormValues: { provider: "", amount: "" },
    validate: (form) => !!form.provider.trim() && !!form.amount.trim(),
  });

  // 5. Other Investments
  const otherInvestmentsSection = useCalculatorSection({
    storageKey: "otherInvestments",
    initialFormValues: { name: "", amount: "" },
    validate: (form) => !!form.name.trim() && !!form.amount.trim(),
  });

  return (
    <NetWorthStepBase
      title="Investments"
      illustration="https://res.cloudinary.com/dakj5jauf/image/upload/v1778396454/f000d395-b0c1-4199-a26a-c86869d075cf_badkxu.jpg"
      handleNext={handleNext}
      handleBack={handleBack}
    >
      <Box sx={{ width: "100%", color: "#272727" }}>
        {/* Stocks and Equities */}
        <CalculatorSection
          title="Stocks and Equities"
          panelId="stocks"
          expanded={expandedPanel === "stocks"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (sharesSection.handleUpdate()) {
              methods.setValue("stock_name", "");
              methods.setValue("stock_amount", "");
              setExpandedPanel(null);
            }
          }}
          data={sharesSection.data}
          onDelete={sharesSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.name}
        >
          <RoundedTextField
            name="stock_name"
            label="Stock Name *"
            control={methods.control}
            forminput
            value={sharesSection.formValues.name}
            onChange={(e) =>
              sharesSection.handleInputChange("name", e.target.value)
            }
          />
          <RoundedTextField
            name="stock_amount"
            label="Current Value *"
            placeholder={formatPrice(500000)}
            control={methods.control}
            isAmount
            forminput
            value={sharesSection.formValues.amount}
            onChange={(e) =>
              sharesSection.handleInputChange("amount", e.target.value)
            }
          />
        </CalculatorSection>

        {/* Mutual Funds */}
        <CalculatorSection
          title="Mutual Funds"
          panelId="mutual-funds"
          expanded={expandedPanel === "mutual-funds"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (mutualFundsSection.handleUpdate()) {
              methods.setValue("mutual_name", "");
              methods.setValue("mutual_amount", "");
              setExpandedPanel(null);
            }
          }}
          data={mutualFundsSection.data}
          onDelete={mutualFundsSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.name}
        >
          <RoundedTextField
            name="mutual_name"
            label="Fund Name *"
            control={methods.control}
            forminput
            value={mutualFundsSection.formValues.name}
            onChange={(e) =>
              mutualFundsSection.handleInputChange("name", e.target.value)
            }
          />
          <RoundedTextField
            name="mutual_amount"
            label="Current Value *"
            placeholder={formatPrice(1000000)}
            control={methods.control}
            isAmount
            forminput
            value={mutualFundsSection.formValues.amount}
            onChange={(e) =>
              mutualFundsSection.handleInputChange("amount", e.target.value)
            }
          />
        </CalculatorSection>

        {/* Real Estate */}
        <CalculatorSection
          title="Real Estate Investments"
          panelId="real-estate"
          expanded={expandedPanel === "real-estate"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (realEstateSection.handleUpdate()) {
              methods.setValue("re_name", "");
              methods.setValue("re_value", "");
              setExpandedPanel(null);
            }
          }}
          data={realEstateSection.data}
          onDelete={realEstateSection.handleDelete}
          itemAmountKey="value"
          itemTitle={(item) => item.name}
        >
          <RoundedTextField
            name="re_name"
            label="Property Name *"
            control={methods.control}
            forminput
            value={realEstateSection.formValues.name}
            onChange={(e) =>
              realEstateSection.handleInputChange("name", e.target.value)
            }
          />
          <RoundedTextField
            name="re_value"
            label="Current Market Value *"
            placeholder={formatPrice(50000000)}
            control={methods.control}
            isAmount
            forminput
            value={realEstateSection.formValues.value}
            onChange={(e) =>
              realEstateSection.handleInputChange("value", e.target.value)
            }
          />
        </CalculatorSection>

        {/* Pensions / RSA */}
        <CalculatorSection
          title="Retirement Savings Account (RSA)"
          panelId="rsa"
          expanded={expandedPanel === "rsa"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (pensionsSection.handleUpdate()) {
              methods.setValue("rsa_provider", "");
              methods.setValue("rsa_amount", "");
              setExpandedPanel(null);
            }
          }}
          data={pensionsSection.data}
          onDelete={pensionsSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.provider}
        >
          <RoundedTextField
            name="rsa_provider"
            label="PFA Provider *"
            control={methods.control}
            forminput
            value={pensionsSection.formValues.provider}
            onChange={(e) =>
              pensionsSection.handleInputChange("provider", e.target.value)
            }
          />
          <RoundedTextField
            name="rsa_amount"
            label="Current Balance *"
            placeholder={formatPrice(2500000)}
            control={methods.control}
            isAmount
            forminput
            value={pensionsSection.formValues.amount}
            onChange={(e) =>
              pensionsSection.handleInputChange("amount", e.target.value)
            }
          />
        </CalculatorSection>

        {/* Other Investments */}
        <CalculatorSection
          title="Other Investments"
          panelId="other-invest"
          expanded={expandedPanel === "other-invest"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (otherInvestmentsSection.handleUpdate()) {
              methods.setValue("other_inv_name", "");
              methods.setValue("other_inv_amount", "");
              setExpandedPanel(null);
            }
          }}
          data={otherInvestmentsSection.data}
          onDelete={otherInvestmentsSection.handleDelete}
          itemAmountKey="amount"
          itemTitle={(item) => item.name}
        >
          <RoundedTextField
            name="other_inv_name"
            label="Investment Name *"
            control={methods.control}
            forminput
            value={otherInvestmentsSection.formValues.name}
            onChange={(e) =>
              otherInvestmentsSection.handleInputChange("name", e.target.value)
            }
          />
          <RoundedTextField
            name="other_inv_amount"
            label="Amount *"
            placeholder={formatPrice(500000)}
            control={methods.control}
            isAmount
            forminput
            value={otherInvestmentsSection.formValues.amount}
            onChange={(e) =>
              otherInvestmentsSection.handleInputChange(
                "amount",
                e.target.value
              )
            }
          />
        </CalculatorSection>
      </Box>
    </NetWorthStepBase>
  );
};

export default NetWorthInvestments;
