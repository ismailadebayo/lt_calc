"use client";
import React, { useState } from "react";
import Image from "next/image";
import { RoundedTextField } from "../../input/Input";
import { RButton } from "../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Box from "@mui/material/Box";
import { formatPrice } from "@/utils/formatPrice";
import { useCalculatorSection } from "@/hooks/useCalculatorSection";
import { CalculatorSection } from "../CalculatorSection";
import { ZakatFormValues } from "@/types/calculator";

interface ZakatOtherProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<ZakatFormValues>;
}

const ZakatOther: React.FC<ZakatOtherProps> = ({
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
    validate: (form) => !!form.name?.trim() && !!form.value?.trim(),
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
    validate: (form) => !!form.name?.trim() && !!form.value?.trim(),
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
    validate: (form) => !!form.name?.trim() && !!form.value?.trim(),
  });

  return (
    <div className="flex flex-row w-full w-full max-w-5xl mx-auto px-8 py-12 items-center justify-between gap-12 items-top justify-between">
      <div>
        <Image
          width={323.24}
          height={414}
          src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2F4aa24e5170184e21ad8f4d18eb9315f3?format=webp&width=800&height=1200"
          alt="ZAKAT"
          className="max-w-[450px] lg:w-[800px] mb-9 rounded-xl"
        />
      </div>
      {/* <div>
              <div className="w-[450px] h-[414px] flex items-center justify-center rounded-xl bg-[#FFFFFF] mb-7">
                <Image
                  width={323.24}
                  height={314}
                  src="/assets/images/zakat.png"
                  alt="ZAKAT"
                  className="w-[323.24px] h-[314px]"
                />
              </div>
            </div> */}

      <div className="w-[446px]">
        <div className="pb-6">
          <h2 className="text-[24px] font-[500] pb-4 text-[#000]">Assets</h2>

          <Box
            sx={{
              width: "430px",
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
                if (assetSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), asset_name: "", asset_description: "", asset_dateAcquired: "", asset_value: "" });
                  setExpandedPanel(null);
                }
              }}
              data={assetSection.data}
              onDelete={assetSection.handleDelete}
              itemAmountKey="value"
              itemTitle={(item) => item.name || ""}
            >
              <RoundedTextField
                name="asset_name"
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
                name="asset_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={assetSection.formValues.description}
                onChange={(e) =>
                  assetSection.handleInputChange("description", e.target.value)
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="asset_dateAcquired"
                    label="Date Acquired"
                    type="date"
                    control={methods.control}
                    forminput
                    value={assetSection.formValues.dateAcquired}
                    onChange={(e) =>
                      assetSection.handleInputChange(
                        "dateAcquired",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="asset_value"
                    label="Value of asset"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={assetSection.formValues.value}
                    onChange={(e) =>
                      assetSection.handleInputChange("value", e.target.value)
                    }
                  />
                </div>
              </div>
            </CalculatorSection>

            <CalculatorSection
              title="Trade Inventory"
              panelId="panel2"
              expanded={expandedPanel === "panel2"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (tradeInventorySection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), tradeInventory_name: "", tradeInventory_description: "", tradeInventory_dateAcquired: "", tradeInventory_value: "" });
                  setExpandedPanel(null);
                }
              }}
              data={tradeInventorySection.data}
              onDelete={tradeInventorySection.handleDelete}
              itemAmountKey="value"
              itemTitle={(item) => item.name || ""}
            >
              <RoundedTextField
                name="tradeInventory_name"
                label="Asset Name *"
                placeholder="Inventory Item"
                control={methods.control}
                forminput
                value={tradeInventorySection.formValues.name}
                onChange={(e) =>
                  tradeInventorySection.handleInputChange(
                    "name",
                    e.target.value
                  )
                }
              />
              <RoundedTextField
                name="tradeInventory_description"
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
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="tradeInventory_dateAcquired"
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
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="tradeInventory_value"
                    label="Value of asset"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={tradeInventorySection.formValues.value}
                    onChange={(e) =>
                      tradeInventorySection.handleInputChange(
                        "value",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
            </CalculatorSection>

            <CalculatorSection
              title="Others"
              panelId="panel3"
              expanded={expandedPanel === "panel3"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (otherAssetsSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), otherAssets_name: "", otherAssets_description: "", otherAssets_dateAcquired: "", otherAssets_value: "" });
                  setExpandedPanel(null);
                }
              }}
              data={otherAssetsSection.data}
              onDelete={otherAssetsSection.handleDelete}
              itemAmountKey="value"
              itemTitle={(item) => item.name || ""}
            >
              <RoundedTextField
                name="otherAssets_name"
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
                name="otherAssets_description"
                label="Description"
                placeholder="Doe"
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
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="otherAssets_dateAcquired"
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
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="otherAssets_value"
                    label="Value of asset"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={otherAssetsSection.formValues.value}
                    onChange={(e) =>
                      otherAssetsSection.handleInputChange(
                        "value",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
            </CalculatorSection>
          </Box>

          <div className="mr-5 inline">
            <RButton
              onClick={handleBack}
              variant="outlined"
              mdWidth
            >
              Back
            </RButton>
          </div>
          <div className="inline">
            <RButton
              onClick={handleNext}
              variant="contained"
              mdWidth
            >
              Continue
            </RButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZakatOther;
