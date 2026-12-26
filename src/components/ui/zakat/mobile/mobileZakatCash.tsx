"use client";
import React, { useState } from "react";
import { RoundedTextField } from "../../../input/Input";
import { RButton } from '../../../nav/Button';
import { UseFormReturn } from "react-hook-form";
import Box from '@mui/material/Box';
import { formatPrice } from "@/utils/formatPrice";
import { useCalculatorSection } from "@/hooks/useCalculatorSection";
import { CalculatorSection } from "../../CalculatorSection";
import { ZakatFormValues } from "@/types/calculator";
import { nisabConfig } from "@/config/nisab.config";

interface MobileZakatCashProps {
    handleNext: () => void;
    handleBack: () => void;
    methods: UseFormReturn<ZakatFormValues>;
}

const nisab = nisabConfig.value
const nisabDate = nisabConfig.date

const MobileZakatCash: React.FC<MobileZakatCashProps> = ({
    handleNext,
    handleBack,
    methods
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
    const cashInBankSection = useCalculatorSection({
        storageKey: "cashInBank",
        initialFormValues: { bankName: "", description: "", valueDate: "", amount: "", bankBranch: "" },
        validate: (form) => !!form.bankName?.trim() && !!form.amount?.trim(),
    });

    // 3. Deposits
    const depositsSection = useCalculatorSection({
        storageKey: "deposits",
        initialFormValues: { bankName: "", description: "", depositDate: "", amount: "", location: "" },
        validate: (form) => !!form.bankName?.trim() && !!form.amount?.trim(),
    });

    // 4. Loans
    const loansSection = useCalculatorSection({
        storageKey: "loans",
        initialFormValues: { beneficiary: "", memo: "", loanDate: "", amount: "", address: "" },
        validate: (form) => !!form.beneficiary?.trim() && !!form.amount?.trim(),
    });

    return (
        <div className="flex flex-col w-full px-[20px] py-[30px]">
            <div className="pb-6">
                <h2 className="text-[20px] font-[500] pb-2 text-[#000]">Cash</h2>
                <p className="text-[#626262] text-[10px] pb-4">
                    Nisab is {formatPrice(nisab)} (as at {nisabDate})
                </p>

                <Box sx={{
                    width: '100%',
                    backgroundColor: '#F0F0F0',
                    marginBottom: '40px',
                    color: '#272727',
                }}>
                    <CalculatorSection
                        title="Cash in hand"
                        panelId="panel1"
                        expanded={expandedPanel === "panel1"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (cashSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={cashSection.data}
                        onDelete={cashSection.handleDelete}
                        itemAmountKey="amount"
                        itemTitle="Cash in hand"
                        mobile={true}
                    >
                        <RoundedTextField
                            name="amount"
                            label="Amount"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={cashSection.formValues.amount}
                            onChange={(e) => cashSection.handleInputChange("amount", e.target.value)}
                        />
                    </CalculatorSection>

                    <CalculatorSection
                        title="Cash in bank"
                        panelId="panel2"
                        expanded={expandedPanel === "panel2"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (cashInBankSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={cashInBankSection.data}
                        onDelete={cashInBankSection.handleDelete}
                        itemAmountKey="amount"
                        itemTitle={(item) => item.bankName || ""}
                        mobile={true}
                    >
                        <RoundedTextField
                            name="bankName"
                            label="Bank Name *"
                            placeholder="Bank Name"
                            control={methods.control}
                            forminput
                            value={cashInBankSection.formValues.bankName}
                            onChange={(e) => cashInBankSection.handleInputChange("bankName", e.target.value)}
                        />
                        <RoundedTextField
                            name="description"
                            label="Description"
                            placeholder="Description"
                            control={methods.control}
                            forminput
                            value={cashInBankSection.formValues.description}
                            onChange={(e) => cashInBankSection.handleInputChange("description", e.target.value)}
                        />
                        <RoundedTextField
                            name="valueDate"
                            label="Value Date"
                            type="date"
                            control={methods.control}
                            forminput
                            value={cashInBankSection.formValues.valueDate}
                            onChange={(e) => cashInBankSection.handleInputChange("valueDate", e.target.value)}
                        />
                        <RoundedTextField
                            name="amount"
                            label="Amount"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={cashInBankSection.formValues.amount}
                            onChange={(e) => cashInBankSection.handleInputChange("amount", e.target.value)}
                        />
                        <RoundedTextField
                            name="bankBranch"
                            label="Bank Branch"
                            placeholder="Branch"
                            control={methods.control}
                            forminput
                            value={cashInBankSection.formValues.bankBranch}
                            onChange={(e) => cashInBankSection.handleInputChange("bankBranch", e.target.value)}
                        />
                    </CalculatorSection>

                    <CalculatorSection
                        title="Deposits"
                        panelId="panel3"
                        expanded={expandedPanel === "panel3"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (depositsSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={depositsSection.data}
                        onDelete={depositsSection.handleDelete}
                        itemAmountKey="amount"
                        itemTitle={(item) => item.bankName || ""}
                        mobile={true}
                    >
                        <RoundedTextField
                            name="bankName"
                            label="Bank Name *"
                            placeholder="Bank Name"
                            control={methods.control}
                            forminput
                            value={depositsSection.formValues.bankName}
                            onChange={(e) => depositsSection.handleInputChange("bankName", e.target.value)}
                        />
                        <RoundedTextField
                            name="description"
                            label="Description"
                            placeholder="Description"
                            control={methods.control}
                            forminput
                            value={depositsSection.formValues.description}
                            onChange={(e) => depositsSection.handleInputChange("description", e.target.value)}
                        />
                        <RoundedTextField
                            name="depositDate"
                            label="Deposit Date"
                            type="date"
                            control={methods.control}
                            forminput
                            value={depositsSection.formValues.depositDate}
                            onChange={(e) => depositsSection.handleInputChange("depositDate", e.target.value)}
                        />
                        <RoundedTextField
                            name="amount"
                            label="Amount"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={depositsSection.formValues.amount}
                            onChange={(e) => depositsSection.handleInputChange("amount", e.target.value)}
                        />
                        <RoundedTextField
                            name="location"
                            label="Location"
                            placeholder="Location"
                            control={methods.control}
                            forminput
                            value={depositsSection.formValues.location}
                            onChange={(e) => depositsSection.handleInputChange("location", e.target.value)}
                        />
                    </CalculatorSection>

                    <CalculatorSection
                        title="Loans"
                        panelId="panel4"
                        expanded={expandedPanel === "panel4"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (loansSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={loansSection.data}
                        onDelete={loansSection.handleDelete}
                        itemAmountKey="amount"
                        itemTitle={(item) => item.beneficiary || ""}
                        mobile={true}
                    >
                        <RoundedTextField
                            name="beneficiary"
                            label="Beneficiary *"
                            placeholder="Beneficiary Name"
                            control={methods.control}
                            forminput
                            value={loansSection.formValues.beneficiary}
                            onChange={(e) => loansSection.handleInputChange("beneficiary", e.target.value)}
                        />
                        <RoundedTextField
                            name="memo"
                            label="Memo"
                            placeholder="Memo"
                            control={methods.control}
                            forminput
                            value={loansSection.formValues.memo}
                            onChange={(e) => loansSection.handleInputChange("memo", e.target.value)}
                        />
                        <RoundedTextField
                            name="loanDate"
                            label="Loan Date"
                            type="date"
                            control={methods.control}
                            forminput
                            value={loansSection.formValues.loanDate}
                            onChange={(e) => loansSection.handleInputChange("loanDate", e.target.value)}
                        />
                        <RoundedTextField
                            name="amount"
                            label="Amount"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={loansSection.formValues.amount}
                            onChange={(e) => loansSection.handleInputChange("amount", e.target.value)}
                        />
                        <RoundedTextField
                            name="address"
                            label="Address"
                            placeholder="Address"
                            control={methods.control}
                            forminput
                            value={loansSection.formValues.address}
                            onChange={(e) => loansSection.handleInputChange("address", e.target.value)}
                        />
                    </CalculatorSection>
                </Box>

                <div className="flex flex-col gap-4">
                    <RButton onClick={handleNext} variant="contained" fullWidth>Continue</RButton>
                    <RButton onClick={handleBack} variant="outlined" fullWidth>Back</RButton>
                </div>
            </div>
        </div>
    );
};

export default MobileZakatCash;
