"use client";
import React, { useState } from "react";
// import Image from "next/image";
import { RoundedTextField } from "../../../input/Input";
import { RButton } from "../../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Box from "@mui/material/Box";
import { formatPrice } from "@/utils/formatPrice";
import { useCalculatorSection } from "@/hooks/useCalculatorSection";
import { CalculatorSection } from "../../CalculatorSection";

interface MobileZakatLiabilitiesProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<any>;
}

const MobileZakatLiabilities: React.FC<MobileZakatLiabilitiesProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const [expandedPanel, setExpandedPanel] = useState<string | null>(null);

  const handleAccordionToggle = (panel: string) => {
    setExpandedPanel(expandedPanel === panel ? null : panel);
  };

  // 1. Borrowed Money
  const borrowedMoneySection = useCalculatorSection({
    storageKey: "borrowedMoney",
    initialFormValues: {
      lenderName: "",
      description: "",
      valueDate: "",
      amount: "",
    },
    validate: (form) => !!form.lenderName.trim() && !!form.amount.trim(),
  });

  // 2. Goods Bought on Credit
  const goodsSection = useCalculatorSection({
    storageKey: "goodsBoughtOnCredit",
    initialFormValues: {
      goodNames: "",
      description: "",
      dateBought: "",
      amount: "",
      store: "",
    },
    validate: (form) => !!form.goodNames.trim() && !!form.amount.trim(),
  });

  // 3. Taxes Due
  const taxesDueSection = useCalculatorSection({
    storageKey: "taxesDue",
    initialFormValues: {
      lenderName: "",
      description: "",
      valueDate: "",
      amount: "",
    },
    validate: (form) => !!form.lenderName.trim() && !!form.amount.trim(),
  });

  // 4. Rent Due
  const rentDueSection = useCalculatorSection({
    storageKey: "rentDue",
    initialFormValues: {
      liabilityName: "",
      description: "",
      dateAcquired: "",
      liabilityValue: "",
      liabilityLocation: "",
    },
    validate: (form) =>
      !!form.liabilityName.trim() && !!form.liabilityValue.trim(),
  });

  // 5. Other Bills
  const otherBillsSection = useCalculatorSection({
    storageKey: "otherBills",
    initialFormValues: {
      liabilityName: "",
      description: "",
      dateAcquired: "",
      liabilityValue: "",
      liabilityLocation: "",
    },
    validate: (form) =>
      !!form.liabilityName.trim() && !!form.liabilityValue.trim(),
  });

  return (
    <div className="flex flex-col w-full px-[20px] py-[30px]">
      <div className="pb-6">
        <h2 className="text-[20px] font-[500] pb-4 text-[#000]">Liabilities</h2>

        <Box
          sx={{
            width: "100%",
            backgroundColor: "#F0F0F0",
            marginBottom: "40px",
            color: "#272727",
          }}
        >
          <CalculatorSection
            title="Borrowed money"
            panelId="panel1"
            expanded={expandedPanel === "panel1"}
            onToggle={handleAccordionToggle}
            onClose={() => setExpandedPanel(null)}
            onUpdate={() => {
              if (borrowedMoneySection.handleUpdate()) setExpandedPanel(null);
            }}
            data={borrowedMoneySection.data}
            onDelete={borrowedMoneySection.handleDelete}
            itemAmountKey="amount"
            itemTitle={(item) => item.lenderName}
            mobile={true}
          >
            <RoundedTextField
              name="lenderName"
              label="Lender Name *"
              placeholder="Jonathan"
              control={methods.control}
              forminput
              value={borrowedMoneySection.formValues.lenderName}
              onChange={(e) =>
                borrowedMoneySection.handleInputChange(
                  "lenderName",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="description"
              label="Description"
              placeholder="Doe"
              control={methods.control}
              forminput
              value={borrowedMoneySection.formValues.description}
              onChange={(e) =>
                borrowedMoneySection.handleInputChange(
                  "description",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="valueDate"
              label="Value Date"
              type="date"
              control={methods.control}
              forminput
              value={borrowedMoneySection.formValues.valueDate}
              onChange={(e) =>
                borrowedMoneySection.handleInputChange(
                  "valueDate",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="amount"
              label="Amount"
              placeholder={formatPrice(5028480)}
              control={methods.control}
              isAmount
              forminput
              value={borrowedMoneySection.formValues.amount}
              onChange={(e) =>
                borrowedMoneySection.handleInputChange("amount", e.target.value)
              }
            />
          </CalculatorSection>

          <CalculatorSection
            title="Goods bought on credit"
            panelId="panel2"
            expanded={expandedPanel === "panel2"}
            onToggle={handleAccordionToggle}
            onClose={() => setExpandedPanel(null)}
            onUpdate={() => {
              if (goodsSection.handleUpdate()) setExpandedPanel(null);
            }}
            data={goodsSection.data}
            onDelete={goodsSection.handleDelete}
            itemAmountKey="amount"
            itemTitle={(item) => item.goodNames}
            mobile={true}
          >
            <RoundedTextField
              name="goodNames"
              label="Name of Goods *"
              placeholder="Jonathan"
              control={methods.control}
              forminput
              value={goodsSection.formValues.goodNames}
              onChange={(e) =>
                goodsSection.handleInputChange("goodNames", e.target.value)
              }
            />
            <RoundedTextField
              name="description"
              label="Description"
              placeholder="Doe"
              control={methods.control}
              forminput
              value={goodsSection.formValues.description}
              onChange={(e) =>
                goodsSection.handleInputChange("description", e.target.value)
              }
            />
            <RoundedTextField
              name="dateBought"
              label="Date bought"
              type="date"
              control={methods.control}
              forminput
              value={goodsSection.formValues.dateBought}
              onChange={(e) =>
                goodsSection.handleInputChange("dateBought", e.target.value)
              }
            />
            <RoundedTextField
              name="amount"
              label="Amount"
              placeholder={formatPrice(5028480)}
              control={methods.control}
              isAmount
              forminput
              value={goodsSection.formValues.amount}
              onChange={(e) =>
                goodsSection.handleInputChange("amount", e.target.value)
              }
            />
            <RoundedTextField
              name="store"
              label="Store"
              placeholder="Doe"
              control={methods.control}
              forminput
              value={goodsSection.formValues.store}
              onChange={(e) =>
                goodsSection.handleInputChange("store", e.target.value)
              }
            />
          </CalculatorSection>

          <CalculatorSection
            title="Taxes Due"
            panelId="panel3"
            expanded={expandedPanel === "panel3"}
            onToggle={handleAccordionToggle}
            onClose={() => setExpandedPanel(null)}
            onUpdate={() => {
              if (taxesDueSection.handleUpdate()) setExpandedPanel(null);
            }}
            data={taxesDueSection.data}
            onDelete={taxesDueSection.handleDelete}
            itemAmountKey="amount"
            itemTitle={(item) => item.lenderName || "Tax Due"}
            mobile={true}
          >
            <RoundedTextField
              name="lenderName"
              label="Lender Name *"
              placeholder="Jonathan"
              control={methods.control}
              forminput
              value={taxesDueSection.formValues.lenderName}
              onChange={(e) =>
                taxesDueSection.handleInputChange("lenderName", e.target.value)
              }
            />
            <RoundedTextField
              name="description"
              label="Description"
              placeholder="Doe"
              control={methods.control}
              forminput
              value={taxesDueSection.formValues.description}
              onChange={(e) =>
                taxesDueSection.handleInputChange("description", e.target.value)
              }
            />
            <RoundedTextField
              name="valueDate"
              label="Value Date"
              type="date"
              control={methods.control}
              forminput
              value={taxesDueSection.formValues.valueDate}
              onChange={(e) =>
                taxesDueSection.handleInputChange("valueDate", e.target.value)
              }
            />
            <RoundedTextField
              name="amount"
              label="Amount"
              placeholder={formatPrice(5028480)}
              control={methods.control}
              isAmount
              forminput
              value={taxesDueSection.formValues.amount}
              onChange={(e) =>
                taxesDueSection.handleInputChange("amount", e.target.value)
              }
            />
          </CalculatorSection>

          <CalculatorSection
            title="Rent Due"
            panelId="panel4"
            expanded={expandedPanel === "panel4"}
            onToggle={handleAccordionToggle}
            onClose={() => setExpandedPanel(null)}
            onUpdate={() => {
              if (rentDueSection.handleUpdate()) setExpandedPanel(null);
            }}
            data={rentDueSection.data}
            onDelete={rentDueSection.handleDelete}
            itemAmountKey="liabilityValue"
            itemTitle={(item) => item.liabilityName}
            mobile={true}
          >
            <RoundedTextField
              name="liabilityName"
              label="Liability Name *"
              placeholder="Jonathan"
              control={methods.control}
              forminput
              value={rentDueSection.formValues.liabilityName}
              onChange={(e) =>
                rentDueSection.handleInputChange(
                  "liabilityName",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="description"
              label="Description"
              placeholder="Doe"
              control={methods.control}
              forminput
              value={rentDueSection.formValues.description}
              onChange={(e) =>
                rentDueSection.handleInputChange("description", e.target.value)
              }
            />
            <RoundedTextField
              name="dateAcquired"
              label="Date Acquired"
              type="date"
              control={methods.control}
              forminput
              value={rentDueSection.formValues.dateAcquired}
              onChange={(e) =>
                rentDueSection.handleInputChange("dateAcquired", e.target.value)
              }
            />
            <RoundedTextField
              name="liabilityValue"
              label="Value of Liability"
              placeholder={formatPrice(5028480)}
              control={methods.control}
              isAmount
              forminput
              value={rentDueSection.formValues.liabilityValue}
              onChange={(e) =>
                rentDueSection.handleInputChange(
                  "liabilityValue",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="liabilityLocation"
              label="Liability Location"
              placeholder="Doe"
              control={methods.control}
              forminput
              value={rentDueSection.formValues.liabilityLocation}
              onChange={(e) =>
                rentDueSection.handleInputChange(
                  "liabilityLocation",
                  e.target.value
                )
              }
            />
          </CalculatorSection>

          <CalculatorSection
            title={
              <>
                Other bills
                <span className="text-[10px] font-normal block mt-1">
                  (For services rendered due immediately)
                </span>
              </>
            }
            panelId="panel5"
            expanded={expandedPanel === "panel5"}
            onToggle={handleAccordionToggle}
            onClose={() => setExpandedPanel(null)}
            onUpdate={() => {
              if (otherBillsSection.handleUpdate()) setExpandedPanel(null);
            }}
            data={otherBillsSection.data}
            onDelete={otherBillsSection.handleDelete}
            itemAmountKey="liabilityValue"
            itemTitle={(item) => item.liabilityName}
            mobile={true}
          >
            <RoundedTextField
              name="liabilityName"
              label="Liability Name *"
              placeholder="Jonathan"
              control={methods.control}
              forminput
              value={otherBillsSection.formValues.liabilityName}
              onChange={(e) =>
                otherBillsSection.handleInputChange(
                  "liabilityName",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="description"
              label="Description"
              placeholder="Doe"
              control={methods.control}
              forminput
              value={otherBillsSection.formValues.description}
              onChange={(e) =>
                otherBillsSection.handleInputChange(
                  "description",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="dateAcquired"
              label="Date Acquired"
              type="date"
              control={methods.control}
              forminput
              value={otherBillsSection.formValues.dateAcquired}
              onChange={(e) =>
                otherBillsSection.handleInputChange(
                  "dateAcquired",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="liabilityValue"
              label="Value of Liability"
              placeholder={formatPrice(5028480)}
              control={methods.control}
              isAmount
              forminput
              value={otherBillsSection.formValues.liabilityValue}
              onChange={(e) =>
                otherBillsSection.handleInputChange(
                  "liabilityValue",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="liabilityLocation"
              label="Liability Location"
              placeholder="Doe"
              control={methods.control}
              forminput
              value={otherBillsSection.formValues.liabilityLocation}
              onChange={(e) =>
                otherBillsSection.handleInputChange(
                  "liabilityLocation",
                  e.target.value
                )
              }
            />
          </CalculatorSection>
        </Box>

        <div className="flex flex-col gap-4">
          <RButton
            onClick={handleNext}
            variant="contained"
            fullWidth
          >
            Continue
          </RButton>
          <RButton
            onClick={handleBack}
            variant="outlined"
            fullWidth
          >
            Back
          </RButton>
        </div>
      </div>
    </div>
  );
};

export default MobileZakatLiabilities;
