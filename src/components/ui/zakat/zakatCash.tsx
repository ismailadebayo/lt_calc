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
import { nisabConfig } from "@/config/nisab.config";

interface ZakatCashProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<ZakatFormValues>;
}

const nisab = nisabConfig.value;
const nisabDate = nisabConfig.date;

const ZakatCash: React.FC<ZakatCashProps> = ({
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
    storageKey: "cashInHand",
    initialFormValues: { amount: "" },
    validate: (form) => !!form.amount?.trim(),
  });

  // 2. Cash in Bank
  const bankSection = useCalculatorSection({
    storageKey: "cashInBank",
    initialFormValues: {
      bankName: "",
      description: "",
      valueDate: "",
      amount: "",
      bankBranch: "",
    },
    validate: (form) => !!form.bankName?.trim() && !!form.amount?.trim(),
  });

  // 3. Deposit for some future purpose
  const depositSection = useCalculatorSection({
    storageKey: "deposits",
    initialFormValues: {
      bankName: "",
      description: "",
      depositDate: "",
      amount: "",
      location: "",
    },
    validate: (form) => !!form.bankName?.trim() && !!form.amount?.trim(),
  });

  // 4. Amounts given out as loans
  const loanSection = useCalculatorSection({
    storageKey: "loans",
    initialFormValues: {
      beneficiary: "",
      memo: "",
      loanDate: "",
      amount: "",
      address: "",
    },
    validate: (form) => !!form.beneficiary?.trim() && !!form.amount?.trim(),
  });

  return (
    <div className="flex flex-row w-full w-full max-w-5xl mx-auto px-8 py-12 items-center gap-12 items-top justify-between">
      <div>
          <Image
            width={323.24}
            height={414}
            src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2Fb3a20333ab054da2b7b5abd5d1520b41?format=webp&width=800&height=1200"
            alt="ZAKAT"
            className="max-w-[450px] lg:w-[800px] mb-9 rounded-xl"
          />
        <RoundedTextField
          name="nisab"
          label="Nisab"
          placeholder={formatPrice(nisab)}
          control={methods.control}
          disabled
        />
        <p className="pb-8">(As at {nisabDate})</p>
      </div>
      {/* <div>
        <div className="max-w-[450px] h-[414px] flex items-center justify-center rounded-xl bg-[#FFFFFF] mb-7">
          <Image
            width={323.24}
            height={414}
            src="/assets/images/zakat.png"
            alt="ZAKAT"
            className="max-w-[323.24px] max-h-[314px]"
          />
        </div>
        <RoundedTextField
          name="nisab"
          label="Nisab"
          placeholder={formatPrice(nisab)}
          control={methods.control}
          disabled
        />
        <p className="pb-8">(As at {nisabDate})</p>
      </div> */}

      <div className="max-w-[446px] lg:min-w-[500px] pr-0">
        <div className="pb-6">
          <h2 className="text-[24px] font-[500] pb-4 text-[#000]">Cash</h2>

          <Box
            sx={{
              // maxWidth: "430px",
              width: "100%",
              backgroundColor: "#F0F0F0",
              marginBottom: "40px",
              color: "#272727",
            }}
          >
            <CalculatorSection
              title="Cash in hand"
              panelId="panel1"
              expanded={expandedPanel === "panel1"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (cashSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), cashInHand_amount: "" });
                  setExpandedPanel(null);
                }
              }}
              data={cashSection.data}
              onDelete={cashSection.handleDelete}
              itemAmountKey="amount"
              itemTitle="Cash in hand"
            >
              <RoundedTextField
                name="cashInHand_amount"
                label="Amount"
                placeholder={formatPrice(5028480)}
                control={methods.control}
                isAmount
                forminput
                value={cashSection.formValues.amount}
                onChange={(e) =>
                  cashSection.handleInputChange("amount", e.target.value)
                }
              />
            </CalculatorSection>

            <CalculatorSection
              title="Cash in bank"
              panelId="panel2"
              expanded={expandedPanel === "panel2"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (bankSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), cashInBank_bankName: "", cashInBank_description: "", cashInBank_valueDate: "", cashInBank_amount: "", cashInBank_bankBranch: "" });
                  setExpandedPanel(null);
                }
              }}
              data={bankSection.data}
              onDelete={bankSection.handleDelete}
              itemAmountKey="amount"
              itemTitle={(item) => item.bankName || ""}
            >
              <RoundedTextField
                name="cashInBank_bankName"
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
                name="cashInBank_description"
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
                    name="cashInBank_valueDate"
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
                    name="cashInBank_amount"
                    label="Amount"
                    placeholder="₦ 5,028,480.00"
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
                name="cashInBank_bankBranch"
                label="Bank Branch"
                placeholder="Bank"
                control={methods.control}
                forminput
                value={bankSection.formValues.bankBranch}
                onChange={(e) =>
                  bankSection.handleInputChange("bankBranch", e.target.value)
                }
              />
            </CalculatorSection>

            <CalculatorSection
              title="Deposit for some future purpose"
              subtitle="(eg House, vehicle, Hajj etc)"
              panelId="panel3"
              expanded={expandedPanel === "panel3"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (depositSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), deposit_bankName: "", deposit_description: "", deposit_depositDate: "", deposit_amount: "", deposit_location: "" });
                  setExpandedPanel(null);
                }
              }}
              data={depositSection.data}
              onDelete={depositSection.handleDelete}
              itemAmountKey="amount"
              itemTitle={(item) => item.bankName || ""}
            >
              <RoundedTextField
                name="deposit_bankName"
                label="Bank Name *"
                placeholder="Jonathan"
                control={methods.control}
                forminput
                value={depositSection.formValues.bankName}
                onChange={(e) =>
                  depositSection.handleInputChange("bankName", e.target.value)
                }
              />
              <RoundedTextField
                name="deposit_description"
                label="Description"
                placeholder="Doe"
                control={methods.control}
                forminput
                value={depositSection.formValues.description}
                onChange={(e) =>
                  depositSection.handleInputChange(
                    "description",
                    e.target.value
                  )
                }
              />
              <div className="flex w-full justify-between gap-4">
                <div className="flex-1">
                  <RoundedTextField
                    name="deposit_depositDate"
                    label="Date Deposited"
                    type="date"
                    control={methods.control}
                    forminput
                    value={depositSection.formValues.depositDate}
                    onChange={(e) =>
                      depositSection.handleInputChange(
                        "depositDate",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="flex-1">
                  <RoundedTextField
                    name="deposit_amount"
                    label="Amount"
                    placeholder="₦ 5,028,480.00"
                    control={methods.control}
                    isAmount
                    forminput
                    value={depositSection.formValues.amount}
                    onChange={(e) =>
                      depositSection.handleInputChange("amount", e.target.value)
                    }
                  />
                </div>
              </div>
              <RoundedTextField
                name="deposit_location"
                label="Location"
                placeholder="Location"
                control={methods.control}
                forminput
                value={depositSection.formValues.location}
                onChange={(e) =>
                  depositSection.handleInputChange("location", e.target.value)
                }
              />
            </CalculatorSection>

            <CalculatorSection
              title="Amounts given out as loans"
              panelId="panel4"
              expanded={expandedPanel === "panel4"}
              onToggle={handleAccordionToggle}
              onClose={() => setExpandedPanel(null)}
              onUpdate={() => {
                if (loanSection.handleUpdate()) {
                  methods.reset({ ...methods.getValues(), loan_beneficiary: "", loan_memo: "", loan_loanDate: "", loan_amount: "", loan_address: "" });
                  setExpandedPanel(null);
                }
              }}
              data={loanSection.data}
              onDelete={loanSection.handleDelete}
              itemAmountKey="amount"
              itemTitle={(item) => item.beneficiary || ""}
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
                    label="Date of Loan"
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
                    placeholder="₦ 5,028,480.00"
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
                label="Beneficiary's address"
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

export default ZakatCash;
