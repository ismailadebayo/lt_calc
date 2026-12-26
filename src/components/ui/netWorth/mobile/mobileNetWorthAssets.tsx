"use client";
import React, { useState } from "react";
import MobileNetWorthStepBase from "./mobileNetWorthStepBase";
import { UseFormReturn } from "react-hook-form";
import Box from "@mui/material/Box";
// import { formatPrice } from "@/utils/formatPrice";
import { useCalculatorSection } from "@/hooks/useCalculatorSection";
import { CalculatorSection } from "../../CalculatorSection";
import { RoundedTextField } from "../../../input/Input";

interface MobileNetWorthAssetsProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<any>;
}

const MobileNetWorthAssets: React.FC<MobileNetWorthAssetsProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const [expandedPanel, setExpandedPanel] = useState<string | null>(null);

  const handleAccordionToggle = (panel: string) => {
    setExpandedPanel(expandedPanel === panel ? null : panel);
  };

  // 1. Vehicles
  const vehiclesSection = useCalculatorSection({
    storageKey: "vehicles",
    initialFormValues: { make: "", model: "", value: "" },
    validate: (form) => !!form.make.trim() && !!form.value.trim(),
  });

  // 2. Household Furnishings & Appliances
  const furnishingsSection = useCalculatorSection({
    storageKey: "furnishings",
    initialFormValues: { description: "", value: "" },
    validate: (form) => !!form.value.trim(),
  });

  // 3. Jewelry / Precious Metals (Shared with Zakat assets)
  const jewelrySection = useCalculatorSection({
    storageKey: "assets",
    initialFormValues: { name: "", value: "" },
    validate: (form) => !!form.name.trim() && !!form.value.trim(),
  });

  // 4. Trade Inventory (Shared)
  const inventorySection = useCalculatorSection({
    storageKey: "tradeInventory",
    initialFormValues: { name: "", value: "" },
    validate: (form) => !!form.name.trim() && !!form.value.trim(),
  });

  // 5. Other Assets (Shared)
  const otherAssetsSection = useCalculatorSection({
    storageKey: "otherAssets",
    initialFormValues: { name: "", value: "" },
    validate: (form) => !!form.name.trim() && !!form.value.trim(),
  });

  return (
    <MobileNetWorthStepBase
      title="Assets"
      illustration="https://res.cloudinary.com/dakj5jauf/image/upload/v1778396454/3b12aab1-8a35-4a89-85de-0a4ae50bc6f6_y7es9l.jpg"
      handleNext={handleNext}
      handleBack={handleBack}
    >
      <Box sx={{ width: "100%", color: "#272727" }}>
        {/* Vehicles */}
        <CalculatorSection
          mobile
          title="Vehicles"
          panelId="vehicles"
          expanded={expandedPanel === "vehicles"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (vehiclesSection.handleUpdate()) setExpandedPanel(null);
          }}
          data={vehiclesSection.data}
          onDelete={vehiclesSection.handleDelete}
          itemAmountKey="value"
          itemTitle={(item) => `${item.make} ${item.model}`}
        >
          <RoundedTextField
            name="veh_make"
            label="Make/Model *"
            control={methods.control}
            forminput
            value={vehiclesSection.formValues.make}
            onChange={(e) => vehiclesSection.handleInputChange("make", e.target.value)}
          />
          <RoundedTextField
            name="veh_value"
            label="Current Value *"
            control={methods.control}
            isAmount
            forminput
            value={vehiclesSection.formValues.value}
            onChange={(e) => vehiclesSection.handleInputChange("value", e.target.value)}
          />
        </CalculatorSection>

        {/* Furnishings */}
        <CalculatorSection
          mobile
          title="Household Furnishings"
          panelId="furnishings"
          expanded={expandedPanel === "furnishings"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (furnishingsSection.handleUpdate()) setExpandedPanel(null);
          }}
          data={furnishingsSection.data}
          onDelete={furnishingsSection.handleDelete}
          itemAmountKey="value"
          itemTitle="Household Items"
        >
          <RoundedTextField
            name="furn_desc"
            label="Description"
            control={methods.control}
            forminput
            value={furnishingsSection.formValues.description}
            onChange={(e) => furnishingsSection.handleInputChange("description", e.target.value)}
          />
          <RoundedTextField
            name="furn_value"
            label="Estimated Total Value *"
            control={methods.control}
            isAmount
            forminput
            value={furnishingsSection.formValues.value}
            onChange={(e) => furnishingsSection.handleInputChange("value", e.target.value)}
          />
        </CalculatorSection>

        {/* Jewelry */}
        <CalculatorSection
          mobile
          title="Jewelry / Precious Metals"
          panelId="jewelry"
          expanded={expandedPanel === "jewelry"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (jewelrySection.handleUpdate()) setExpandedPanel(null);
          }}
          data={jewelrySection.data}
          onDelete={jewelrySection.handleDelete}
          itemAmountKey="value"
          itemTitle={(item) => item.name}
        >
          <RoundedTextField
            name="jewel_name"
            label="Item Description *"
            control={methods.control}
            forminput
            value={jewelrySection.formValues.name}
            onChange={(e) => jewelrySection.handleInputChange("name", e.target.value)}
          />
          <RoundedTextField
            name="jewel_value"
            label="Current Market Value *"
            control={methods.control}
            isAmount
            forminput
            value={jewelrySection.formValues.value}
            onChange={(e) => jewelrySection.handleInputChange("value", e.target.value)}
          />
        </CalculatorSection>

        {/* Trade Inventory */}
        <CalculatorSection
          mobile
          title="Trade Inventory"
          panelId="inventory"
          expanded={expandedPanel === "inventory"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (inventorySection.handleUpdate()) setExpandedPanel(null);
          }}
          data={inventorySection.data}
          onDelete={inventorySection.handleDelete}
          itemAmountKey="value"
          itemTitle={(item) => item.name}
        >
          <RoundedTextField
            name="inv_name"
            label="Business/Item Name *"
            control={methods.control}
            forminput
            value={inventorySection.formValues.name}
            onChange={(e) => inventorySection.handleInputChange("name", e.target.value)}
          />
          <RoundedTextField
            name="inv_value"
            label="Total Value *"
            control={methods.control}
            isAmount
            forminput
            value={inventorySection.formValues.value}
            onChange={(e) => inventorySection.handleInputChange("value", e.target.value)}
          />
        </CalculatorSection>

        {/* Other Assets */}
        <CalculatorSection
          mobile
          title="Other Assets"
          panelId="others"
          expanded={expandedPanel === "others"}
          onToggle={handleAccordionToggle}
          onClose={() => setExpandedPanel(null)}
          onUpdate={() => {
            if (otherAssetsSection.handleUpdate()) setExpandedPanel(null);
          }}
          data={otherAssetsSection.data}
          onDelete={otherAssetsSection.handleDelete}
          itemAmountKey="value"
          itemTitle={(item) => item.name}
        >
          <RoundedTextField
            name="other_asset_name"
            label="Asset Description *"
            control={methods.control}
            forminput
            value={otherAssetsSection.formValues.name}
            onChange={(e) => otherAssetsSection.handleInputChange("name", e.target.value)}
          />
          <RoundedTextField
            name="other_asset_value"
            label="Current Value *"
            control={methods.control}
            isAmount
            forminput
            value={otherAssetsSection.formValues.value}
            onChange={(e) => otherAssetsSection.handleInputChange("value", e.target.value)}
          />
        </CalculatorSection>
      </Box>
    </MobileNetWorthStepBase>
  );
};

export default MobileNetWorthAssets;
