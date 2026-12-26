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

interface ZakatLiabilitiesProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<ZakatFormValues>;
}

const ZakatLiabilities: React.FC<ZakatLiabilitiesProps> = ({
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
    validate: (form) => !!form.lenderName?.trim() && !!form.amount?.trim(),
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
    validate: (form) => !!form.goodNames?.trim() && !!form.amount?.trim(),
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
    validate: (form) => !!form.lenderName?.trim() && !!form.amount?.trim(),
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
      !!form.liabilityName?.trim() && !!form.liabilityValue?.trim(),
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
      !!form.liabilityName?.trim() && !!form.liabilityValue?.trim(),
  });

  return (
    <div className="flex flex-row w-full w-full max-w-5xl mx-auto px-8 py-12 items-center justify-between gap-12 items-top justify-between">
      <div>
        <Image
          width={323.24}
          height={414}
          src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2F1d8f3aadc4fc47649a6ce38f2e938f40?format=webp&width=800&height=1200"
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
            Liabilities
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
              title="Borrowed money"
              panelId="panel1"
              expanded={expandedPanel === "panel1"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (borrowedMoneySection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), borrowedMoney_lenderName: "", borrowedMoney_description: "", borrowedMoney_valueDate: "", borrowedMoney_amount: "" });
                  setExpandedPanel(null);
                }
              }}
              data={borrowedMoneySection.data}
              onDelete={borrowedMoneySection.handleDelete}
              itemAmountKey="amount"
              itemTitle={(item) => item.lenderName || ""}
            >
              <RoundedTextField
                name="borrowedMoney_lenderName"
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
                name="borrowedMoney_description"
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
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="borrowedMoney_valueDate"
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
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="borrowedMoney_amount"
                    label="Amount"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={borrowedMoneySection.formValues.amount}
                    onChange={(e) =>
                      borrowedMoneySection.handleInputChange(
                        "amount",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
            </CalculatorSection>

            <CalculatorSection
              title="Goods bought on credit"
              panelId="panel2"
              expanded={expandedPanel === "panel2"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (goodsSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), goods_goodNames: "", goods_description: "", goods_dateBought: "", goods_amount: "", goods_store: "" });
                  setExpandedPanel(null);
                }
              }}
              data={goodsSection.data}
              onDelete={goodsSection.handleDelete}
              itemAmountKey="amount"
              itemTitle={(item) => item.goodNames || ""}
            >
              <RoundedTextField
                name="goods_goodNames"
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
                name="goods_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={goodsSection.formValues.description}
                onChange={(e) =>
                  goodsSection.handleInputChange("description", e.target.value)
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="goods_dateBought"
                    label="Date bought"
                    type="date"
                    control={methods.control}
                    forminput
                    value={goodsSection.formValues.dateBought}
                    onChange={(e) =>
                      goodsSection.handleInputChange(
                        "dateBought",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="goods_amount"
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
                </div>
              </div>
              <RoundedTextField
                name="goods_store"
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
                if (taxesDueSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), taxes_lenderName: "", taxes_description: "", taxes_valueDate: "", taxes_amount: "" });
                  setExpandedPanel(null);
                }
              }}
              data={taxesDueSection.data}
              onDelete={taxesDueSection.handleDelete}
              itemAmountKey="amount"
              itemTitle={(item) => item.lenderName || "Tax Due"}
            >
              <RoundedTextField
                name="taxes_lenderName"
                label="Lender Name *"
                placeholder="Jonathan"
                control={methods.control}
                forminput
                value={taxesDueSection.formValues.lenderName}
                onChange={(e) =>
                  taxesDueSection.handleInputChange(
                    "lenderName",
                    e.target.value
                  )
                }
              />
              <RoundedTextField
                name="taxes_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={taxesDueSection.formValues.description}
                onChange={(e) =>
                  taxesDueSection.handleInputChange(
                    "description",
                    e.target.value
                  )
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="taxes_valueDate"
                    label="Value Date"
                    type="date"
                    control={methods.control}
                    forminput
                    value={taxesDueSection.formValues.valueDate}
                    onChange={(e) =>
                      taxesDueSection.handleInputChange(
                        "valueDate",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="taxes_amount"
                    label="Amount"
                    placeholder={formatPrice(5028480)}
                    control={methods.control}
                    isAmount
                    forminput
                    value={taxesDueSection.formValues.amount}
                    onChange={(e) =>
                      taxesDueSection.handleInputChange(
                        "amount",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
            </CalculatorSection>

            <CalculatorSection
              title="Rent Due"
              panelId="panel4"
              expanded={expandedPanel === "panel4"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (rentDueSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), rent_liabilityName: "", rent_description: "", rent_dateAcquired: "", rent_liabilityValue: "", rent_liabilityLocation: "" });
                  setExpandedPanel(null);
                }
              }}
              data={rentDueSection.data}
              onDelete={rentDueSection.handleDelete}
              itemAmountKey="liabilityValue"
              itemTitle={(item) => item.liabilityName || ""}
            >
              <RoundedTextField
                name="rent_liabilityName"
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
                name="rent_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={rentDueSection.formValues.description}
                onChange={(e) =>
                  rentDueSection.handleInputChange(
                    "description",
                    e.target.value
                  )
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="rent_dateAcquired"
                    label="Date Acquired"
                    type="date"
                    control={methods.control}
                    forminput
                    value={rentDueSection.formValues.dateAcquired}
                    onChange={(e) =>
                      rentDueSection.handleInputChange(
                        "dateAcquired",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="rent_liabilityValue"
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
                </div>
              </div>
              <RoundedTextField
                name="rent_liabilityLocation"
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
                  <span className="text-[12px] font-normal block mt-1">
                    (For services rendered due immediately)
                  </span>
                </>
              }
              panelId="panel5"
              expanded={expandedPanel === "panel5"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (otherBillsSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), otherBills_liabilityName: "", otherBills_description: "", otherBills_dateAcquired: "", otherBills_liabilityValue: "", otherBills_liabilityLocation: "" });
                  setExpandedPanel(null);
                }
              }}
              data={otherBillsSection.data}
              onDelete={otherBillsSection.handleDelete}
              itemAmountKey="liabilityValue"
              itemTitle={(item) => item.liabilityName || ""}
            >
              <RoundedTextField
                name="otherBills_liabilityName"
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
                name="otherBills_description"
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
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="otherBills_dateAcquired"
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
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="otherBills_liabilityValue"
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
                </div>
              </div>
              <RoundedTextField
                name="otherBills_liabilityLocation"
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

export default ZakatLiabilities;
