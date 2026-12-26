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

interface ZakatInvestmentProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<ZakatFormValues>;
}

const initialValues = {
  name: "",
  description: "",
  date: "",
  value: "",
  location: "",
};

const ZakatInvestment: React.FC<ZakatInvestmentProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const [expandedPanel, setExpandedPanel] = useState<string | null>(null);

  const handleAccordionToggle = (panel: string) => {
    setExpandedPanel(expandedPanel === panel ? null : panel);
  };

  // 1. Shares
  const sharesSection = useCalculatorSection({
    storageKey: "shares",
    initialFormValues: initialValues,
    validate: (form) => !!form.name?.trim() && !!form.value?.trim(),
  });

  // 2. Pensions
  const pensionsSection = useCalculatorSection({
    storageKey: "pensions",
    initialFormValues: initialValues,
    validate: (form) => !!form.name?.trim() && !!form.value?.trim(),
  });

  // 3. Mutual Funds
  const mutualFundsSection = useCalculatorSection({
    storageKey: "mutualFunds",
    initialFormValues: initialValues,
    validate: (form) => !!form.name?.trim() && !!form.value?.trim(),
  });

  // 4. Other Investments
  const otherInvestmentsSection = useCalculatorSection({
    storageKey: "otherInvestments",
    initialFormValues: initialValues,
    validate: (form) => !!form.name?.trim() && !!form.value?.trim(),
  });

  // 5. Real Estate
  const realEstateSection = useCalculatorSection({
    storageKey: "realEstateProperties",
    initialFormValues: initialValues,
    validate: (form) => !!form.name?.trim() && !!form.value?.trim(),
  });

  return (
    <div className="flex flex-roww-full w-full max-w-5xl mx-auto px-8 py-12 items-center justify-between gap-12 items-top justify-between">
      <div>
        <Image
          width={323.24}
          height={414}
          src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2F0f49bd83ee3a4f09950d941996ad85a7?format=webp&width=800&height=1200"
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
          <h2 className="text-[24px] font-[500] pb-4 text-[#000]">
            Investments
          </h2>

          <Box
            sx={{
              width: "430px",
              backgroundColor: "#F0F0F0",
              marginBottom: "40px",
              color: "#272727",
            }}
          >
            <CalculatorSection
              title="Total value of Shares"
              panelId="panel1"
              expanded={expandedPanel === "panel1"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (sharesSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), shares_name: "", shares_description: "", shares_date: "", shares_value: "", shares_location: "" });
                  setExpandedPanel(null);
                }
              }}
              data={sharesSection.data}
              onDelete={sharesSection.handleDelete}
              itemAmountKey="value"
              itemTitle={(item) => item.name || ""}
            >
              <RoundedTextField
                name="shares_name"
                label="Asset Name *"
                placeholder="Jonathan"
                control={methods.control}
                forminput
                value={sharesSection.formValues.name}
                onChange={(e) =>
                  sharesSection.handleInputChange("name", e.target.value)
                }
              />
              <RoundedTextField
                name="shares_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={sharesSection.formValues.description}
                onChange={(e) =>
                  sharesSection.handleInputChange("description", e.target.value)
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="shares_date"
                    label="Date Acquired"
                    placeholder="mm/dd/yy"
                    control={methods.control}
                    forminput
                    value={sharesSection.formValues.date}
                    onChange={(e) =>
                      sharesSection.handleInputChange("date", e.target.value)
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="shares_value"
                    label="Value of asset"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={sharesSection.formValues.value}
                    onChange={(e) =>
                      sharesSection.handleInputChange("value", e.target.value)
                    }
                  />
                </div>
              </div>
              <RoundedTextField
                name="shares_location"
                label="Asset Location"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={sharesSection.formValues.location}
                onChange={(e) =>
                  sharesSection.handleInputChange("location", e.target.value)
                }
              />
            </CalculatorSection>

            <CalculatorSection
              title="Pensions"
              panelId="panel2"
              expanded={expandedPanel === "panel2"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (pensionsSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), pensions_name: "", pensions_description: "", pensions_date: "", pensions_value: "", pensions_location: "" });
                  setExpandedPanel(null);
                }
              }}
              data={pensionsSection.data}
              onDelete={pensionsSection.handleDelete}
              itemAmountKey="value"
              itemTitle={(item) => item.name || ""}
            >
              <RoundedTextField
                name="pensions_name"
                label="Asset Name *"
                placeholder="Jonathan"
                control={methods.control}
                forminput
                value={pensionsSection.formValues.name}
                onChange={(e) =>
                  pensionsSection.handleInputChange("name", e.target.value)
                }
              />
              <RoundedTextField
                name="pensions_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={pensionsSection.formValues.description}
                onChange={(e) =>
                  pensionsSection.handleInputChange(
                    "description",
                    e.target.value
                  )
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="pensions_date"
                    label="Date Acquired"
                    placeholder="mm/dd/yy"
                    control={methods.control}
                    forminput
                    value={pensionsSection.formValues.date}
                    onChange={(e) =>
                      pensionsSection.handleInputChange("date", e.target.value)
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="pensions_value"
                    label="Value of asset"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={pensionsSection.formValues.value}
                    onChange={(e) =>
                      pensionsSection.handleInputChange("value", e.target.value)
                    }
                  />
                </div>
              </div>
              <RoundedTextField
                name="pensions_location"
                label="Asset Location"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={pensionsSection.formValues.location}
                onChange={(e) =>
                  pensionsSection.handleInputChange("location", e.target.value)
                }
              />
            </CalculatorSection>

            <CalculatorSection
              title="Mutual Funds"
              panelId="panel3"
              expanded={expandedPanel === "panel3"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (mutualFundsSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), mutualFunds_name: "", mutualFunds_description: "", mutualFunds_date: "", mutualFunds_value: "", mutualFunds_location: "" });
                  setExpandedPanel(null);
                }
              }}
              data={mutualFundsSection.data}
              onDelete={mutualFundsSection.handleDelete}
              itemAmountKey="value"
              itemTitle={(item) => item.name || ""}
            >
              <RoundedTextField
                name="mutualFunds_name"
                label="Asset Name *"
                placeholder="Jonathan"
                control={methods.control}
                forminput
                value={mutualFundsSection.formValues.name}
                onChange={(e) =>
                  mutualFundsSection.handleInputChange("name", e.target.value)
                }
              />
              <RoundedTextField
                name="mutualFunds_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={mutualFundsSection.formValues.description}
                onChange={(e) =>
                  mutualFundsSection.handleInputChange(
                    "description",
                    e.target.value
                  )
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="mutualFunds_date"
                    label="Date Acquired"
                    type="date"
                    control={methods.control}
                    forminput
                    value={mutualFundsSection.formValues.date}
                    onChange={(e) =>
                      mutualFundsSection.handleInputChange(
                        "date",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="mutualFunds_value"
                    label="Value of asset"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={mutualFundsSection.formValues.value}
                    onChange={(e) =>
                      mutualFundsSection.handleInputChange(
                        "value",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
              <RoundedTextField
                name="mutualFunds_location"
                label="Asset Location"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={mutualFundsSection.formValues.location}
                onChange={(e) =>
                  mutualFundsSection.handleInputChange(
                    "location",
                    e.target.value
                  )
                }
              />
            </CalculatorSection>

            <CalculatorSection
              title="Other cash investments/savings plans"
              panelId="panel4"
              expanded={expandedPanel === "panel4"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (otherInvestmentsSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), otherInvestments_name: "", otherInvestments_description: "", otherInvestments_date: "", otherInvestments_value: "", otherInvestments_location: "" });
                  setExpandedPanel(null);
                }
              }}
              data={otherInvestmentsSection.data}
              onDelete={otherInvestmentsSection.handleDelete}
              itemAmountKey="value"
              itemTitle={(item) => item.name || ""}
            >
              <RoundedTextField
                name="otherInvestments_name"
                label="Asset Name *"
                placeholder="Jonathan"
                control={methods.control}
                forminput
                value={otherInvestmentsSection.formValues.name}
                onChange={(e) =>
                  otherInvestmentsSection.handleInputChange(
                    "name",
                    e.target.value
                  )
                }
              />
              <RoundedTextField
                name="otherInvestments_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={otherInvestmentsSection.formValues.description}
                onChange={(e) =>
                  otherInvestmentsSection.handleInputChange(
                    "description",
                    e.target.value
                  )
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="otherInvestments_date"
                    label="Date Acquired"
                    type="date"
                    control={methods.control}
                    forminput
                    value={otherInvestmentsSection.formValues.date}
                    onChange={(e) =>
                      otherInvestmentsSection.handleInputChange(
                        "date",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="otherInvestments_value"
                    label="Value of asset"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={otherInvestmentsSection.formValues.value}
                    onChange={(e) =>
                      otherInvestmentsSection.handleInputChange(
                        "value",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
              <RoundedTextField
                name="otherInvestments_location"
                label="Asset Location"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={otherInvestmentsSection.formValues.location}
                onChange={(e) =>
                  otherInvestmentsSection.handleInputChange(
                    "location",
                    e.target.value
                  )
                }
              />
            </CalculatorSection>

            <CalculatorSection
              title="Real Estate Properties for rent/sale"
              panelId="panel5"
              expanded={expandedPanel === "panel5"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (realEstateSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), realEstate_name: "", realEstate_description: "", realEstate_date: "", realEstate_value: "", realEstate_location: "" });
                  setExpandedPanel(null);
                }
              }}
              data={realEstateSection.data}
              onDelete={realEstateSection.handleDelete}
              itemAmountKey="value"
              itemTitle={(item) => item.name || ""}
            >
              <RoundedTextField
                name="realEstate_name"
                label="Asset Name *"
                placeholder="Jonathan"
                control={methods.control}
                forminput
                value={realEstateSection.formValues.name}
                onChange={(e) =>
                  realEstateSection.handleInputChange("name", e.target.value)
                }
              />
              <RoundedTextField
                name="realEstate_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={realEstateSection.formValues.description}
                onChange={(e) =>
                  realEstateSection.handleInputChange(
                    "description",
                    e.target.value
                  )
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="realEstate_date"
                    label="Date Acquired"
                    type="date"
                    control={methods.control}
                    forminput
                    value={realEstateSection.formValues.date}
                    onChange={(e) =>
                      realEstateSection.handleInputChange(
                        "date",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="realEstate_value"
                    label="Value of asset"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={realEstateSection.formValues.value}
                    onChange={(e) =>
                      realEstateSection.handleInputChange(
                        "value",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
              <RoundedTextField
                name="realEstate_location"
                label="Asset Location"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={realEstateSection.formValues.location}
                onChange={(e) =>
                  realEstateSection.handleInputChange(
                    "location",
                    e.target.value
                  )
                }
              />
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

export default ZakatInvestment;
