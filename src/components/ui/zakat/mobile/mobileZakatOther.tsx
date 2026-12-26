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

interface MobileZakatOtherProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<any>;
}

const MobileZakatOther: React.FC<MobileZakatOtherProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const [expandedPanel, setExpandedPanel] = useState<string | null>(null);

  const handleAccordionToggle = (panel: string) => {
    setExpandedPanel(expandedPanel === panel ? null : panel);
  };

  // 1. Gold and Silver
  const assetSection = useCalculatorSection({
    storageKey: "assets",
    initialFormValues: {
      name: "",
      description: "",
      dateAcquired: "",
      value: "",
    },
    validate: (form) => !!form.name.trim() && !!form.value.trim(),
  });

  // 2. Trade Inventory
  const tradeInventorySection = useCalculatorSection({
    storageKey: "tradeInventory",
    initialFormValues: {
      name: "",
      description: "",
      dateAcquired: "",
      value: "",
    },
    validate: (form) => !!form.name.trim() && !!form.value.trim(),
  });

  // 3. Others
  const otherAssetsSection = useCalculatorSection({
    storageKey: "otherAssets",
    initialFormValues: {
      name: "",
      description: "",
      dateAcquired: "",
      value: "",
    },
    validate: (form) => !!form.name.trim() && !!form.value.trim(),
  });

  return (
    <div className="flex flex-col w-full px-[20px] py-[30px]">
      <div className="pb-6">
        <h2 className="text-[20px] font-[500] pb-4 text-[#000]">Other</h2>

        <Box
          sx={{
            width: "100%",
            backgroundColor: "#F0F0F0",
            marginBottom: "40px",
            color: "#272727",
          }}
        >
          <CalculatorSection
            title="Gold and Silver"
            panelId="panel1"
            expanded={expandedPanel === "panel1"}
            onToggle={handleAccordionToggle}
            onClose={() => setExpandedPanel(null)}
            onUpdate={() => {
              if (assetSection.handleUpdate()) setExpandedPanel(null);
            }}
            data={assetSection.data}
            onDelete={assetSection.handleDelete}
            itemAmountKey="value"
            itemTitle={(item) => item.name}
            mobile={true}
          >
            <RoundedTextField
              name="name"
              label="Asset Name *"
              placeholder="Gold Ring"
              control={methods.control}
              forminput
              value={assetSection.formValues.name}
              onChange={(e) =>
                assetSection.handleInputChange("name", e.target.value)
              }
            />
            <RoundedTextField
              name="description"
              label="Description"
              placeholder="Description"
              control={methods.control}
              forminput
              value={assetSection.formValues.description}
              onChange={(e) =>
                assetSection.handleInputChange("description", e.target.value)
              }
            />
            <RoundedTextField
              name="dateAcquired"
              label="Date Acquired"
              type="date"
              control={methods.control}
              forminput
              value={assetSection.formValues.dateAcquired}
              onChange={(e) =>
                assetSection.handleInputChange("dateAcquired", e.target.value)
              }
            />
            <RoundedTextField
              name="value"
              label="Value"
              placeholder={formatPrice(5028480)}
              control={methods.control}
              isAmount
              forminput
              value={assetSection.formValues.value}
              onChange={(e) =>
                assetSection.handleInputChange("value", e.target.value)
              }
            />
          </CalculatorSection>

          <CalculatorSection
            title="Trade inventory"
            panelId="panel2"
            expanded={expandedPanel === "panel2"}
            onToggle={handleAccordionToggle}
            onClose={() => setExpandedPanel(null)}
            onUpdate={() => {
              if (tradeInventorySection.handleUpdate()) setExpandedPanel(null);
            }}
            data={tradeInventorySection.data}
            onDelete={tradeInventorySection.handleDelete}
            itemAmountKey="value"
            itemTitle={(item) => item.name}
            mobile={true}
          >
            <RoundedTextField
              name="name"
              label="Item Name *"
              placeholder="Inventory Item"
              control={methods.control}
              forminput
              value={tradeInventorySection.formValues.name}
              onChange={(e) =>
                tradeInventorySection.handleInputChange("name", e.target.value)
              }
            />
            <RoundedTextField
              name="description"
              label="Description"
              placeholder="Description"
              control={methods.control}
              forminput
              value={tradeInventorySection.formValues.description}
              onChange={(e) =>
                tradeInventorySection.handleInputChange(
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
              value={tradeInventorySection.formValues.dateAcquired}
              onChange={(e) =>
                tradeInventorySection.handleInputChange(
                  "dateAcquired",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="value"
              label="Value"
              placeholder={formatPrice(5028480)}
              control={methods.control}
              isAmount
              forminput
              value={tradeInventorySection.formValues.value}
              onChange={(e) =>
                tradeInventorySection.handleInputChange("value", e.target.value)
              }
            />
          </CalculatorSection>

          <CalculatorSection
            title="Others"
            panelId="panel3"
            expanded={expandedPanel === "panel3"}
            onToggle={handleAccordionToggle}
            onClose={() => setExpandedPanel(null)}
            onUpdate={() => {
              if (otherAssetsSection.handleUpdate()) setExpandedPanel(null);
            }}
            data={otherAssetsSection.data}
            onDelete={otherAssetsSection.handleDelete}
            itemAmountKey="value"
            itemTitle={(item) => item.name}
            mobile={true}
          >
            <RoundedTextField
              name="name"
              label="Asset Name *"
              placeholder="Other Asset"
              control={methods.control}
              forminput
              value={otherAssetsSection.formValues.name}
              onChange={(e) =>
                otherAssetsSection.handleInputChange("name", e.target.value)
              }
            />
            <RoundedTextField
              name="description"
              label="Description"
              placeholder="Description"
              control={methods.control}
              forminput
              value={otherAssetsSection.formValues.description}
              onChange={(e) =>
                otherAssetsSection.handleInputChange(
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
              value={otherAssetsSection.formValues.dateAcquired}
              onChange={(e) =>
                otherAssetsSection.handleInputChange(
                  "dateAcquired",
                  e.target.value
                )
              }
            />
            <RoundedTextField
              name="value"
              label="Value"
              placeholder={formatPrice(5028480)}
              control={methods.control}
              isAmount
              forminput
              value={otherAssetsSection.formValues.value}
              onChange={(e) =>
                otherAssetsSection.handleInputChange("value", e.target.value)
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

export default MobileZakatOther;
