"use client";
import React, { useState } from "react";
import { RoundedTextField } from "../../../input/Input";
import { RButton } from '../../../nav/Button';
import { UseFormReturn } from "react-hook-form";
import Box from '@mui/material/Box';
import { formatPrice } from "@/utils/formatPrice";
import { useCalculatorSection } from "@/hooks/useCalculatorSection";
import { CalculatorSection } from "../../CalculatorSection";

interface MobileZakatInvestmentProps {
    handleNext: () => void;
    handleBack: () => void;
    methods: UseFormReturn<any>;
}

const MobileZakatInvestment: React.FC<MobileZakatInvestmentProps> = ({
    handleNext,
    handleBack,
    methods
}) => {
    const [expandedPanel, setExpandedPanel] = useState<string | null>(null);

    const handleAccordionToggle = (panel: string) => {
        setExpandedPanel(expandedPanel === panel ? null : panel);
    };

    // 1. Shares
    const sharesSection = useCalculatorSection({
        storageKey: "shares",
        initialFormValues: { name: "", description: "", date: "", value: "", location: "" },
        validate: (form) => !!form.name.trim() && !!form.value.trim(),
    });

    // 2. Pension
    const pensionSection = useCalculatorSection({
        storageKey: "pensions",
        initialFormValues: { name: "", description: "", date: "", value: "", location: "" },
        validate: (form) => !!form.name.trim() && !!form.value.trim(),
    });

    // 3. Mutual Funds
    const mutualFundsSection = useCalculatorSection({
        storageKey: "mutualFunds",
        initialFormValues: { name: "", description: "", date: "", value: "", location: "" },
        validate: (form) => !!form.name.trim() && !!form.value.trim(),
    });

    // 4. Other Investments
    const otherInvestmentsSection = useCalculatorSection({
        storageKey: "otherInvestments",
        initialFormValues: { name: "", description: "", date: "", value: "", location: "" },
        validate: (form) => !!form.name.trim() && !!form.value.trim(),
    });

    // 5. Real Estate Property
    const realEstateSection = useCalculatorSection({
        storageKey: "realEstateProperties",
        initialFormValues: { name: "", description: "", date: "", value: "", location: "" },
        validate: (form) => !!form.name.trim() && !!form.value.trim(),
    });

    return (
        <div className="flex flex-col w-full px-[20px] py-[30px]">
            <div className="pb-6">
                <h2 className="text-[20px] font-[500] pb-4 text-[#000]">Investments</h2>

                <Box sx={{
                    width: '100%',
                    backgroundColor: '#F0F0F0',
                    marginBottom: '40px',
                    color: '#272727',
                }}>
                    <CalculatorSection
                        title="Shares/Stocks"
                        panelId="panel1"
                        expanded={expandedPanel === "panel1"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (sharesSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={sharesSection.data}
                        onDelete={sharesSection.handleDelete}
                        itemAmountKey="value"
                        itemTitle={(item) => item.name}
                        mobile={true}
                    >
                        <RoundedTextField
                            name="name"
                            label="Security/Company Name *"
                            placeholder="Company Name"
                            control={methods.control}
                            forminput
                            value={sharesSection.formValues.name}
                            onChange={(e) => sharesSection.handleInputChange("name", e.target.value)}
                        />
                        <RoundedTextField
                            name="description"
                            label="Description/Account Number"
                            placeholder="Description"
                            control={methods.control}
                            forminput
                            value={sharesSection.formValues.description}
                            onChange={(e) => sharesSection.handleInputChange("description", e.target.value)}
                        />
                        <RoundedTextField
                            name="date"
                            label="Date"
                            type="date"
                            control={methods.control}
                            forminput
                            value={sharesSection.formValues.date}
                            onChange={(e) => sharesSection.handleInputChange("date", e.target.value)}
                        />
                        <RoundedTextField
                            name="value"
                            label="Value"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={sharesSection.formValues.value}
                            onChange={(e) => sharesSection.handleInputChange("value", e.target.value)}
                        />
                        <RoundedTextField
                            name="location"
                            label="Location"
                            placeholder="Location"
                            control={methods.control}
                            forminput
                            value={sharesSection.formValues.location}
                            onChange={(e) => sharesSection.handleInputChange("location", e.target.value)}
                        />
                    </CalculatorSection>

                    <CalculatorSection
                        title="Pensions"
                        panelId="panel2"
                        expanded={expandedPanel === "panel2"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (pensionSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={pensionSection.data}
                        onDelete={pensionSection.handleDelete}
                        itemAmountKey="value"
                        itemTitle={(item) => item.name}
                        mobile={true}
                    >
                        <RoundedTextField
                            name="name"
                            label="Pension Administrator Name *"
                            placeholder="Pension Name"
                            control={methods.control}
                            forminput
                            value={pensionSection.formValues.name}
                            onChange={(e) => pensionSection.handleInputChange("name", e.target.value)}
                        />
                        <RoundedTextField
                            name="description"
                            label="Description/Account Number"
                            placeholder="Description"
                            control={methods.control}
                            forminput
                            value={pensionSection.formValues.description}
                            onChange={(e) => pensionSection.handleInputChange("description", e.target.value)}
                        />
                        <RoundedTextField
                            name="date"
                            label="Date"
                            type="date"
                            control={methods.control}
                            forminput
                            value={pensionSection.formValues.date}
                            onChange={(e) => pensionSection.handleInputChange("date", e.target.value)}
                        />
                        <RoundedTextField
                            name="value"
                            label="Value"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={pensionSection.formValues.value}
                            onChange={(e) => pensionSection.handleInputChange("value", e.target.value)}
                        />
                        <RoundedTextField
                            name="location"
                            label="Location"
                            placeholder="Location"
                            control={methods.control}
                            forminput
                            value={pensionSection.formValues.location}
                            onChange={(e) => pensionSection.handleInputChange("location", e.target.value)}
                        />
                    </CalculatorSection>

                    <CalculatorSection
                        title="Mutual Funds Units"
                        panelId="panel3"
                        expanded={expandedPanel === "panel3"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (mutualFundsSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={mutualFundsSection.data}
                        onDelete={mutualFundsSection.handleDelete}
                        itemAmountKey="value"
                        itemTitle={(item) => item.name}
                        mobile={true}
                    >
                        <RoundedTextField
                            name="name"
                            label="Fund Manager Name *"
                            placeholder="Fund Manager"
                            control={methods.control}
                            forminput
                            value={mutualFundsSection.formValues.name}
                            onChange={(e) => mutualFundsSection.handleInputChange("name", e.target.value)}
                        />
                        <RoundedTextField
                            name="description"
                            label="Description/Account Number"
                            placeholder="Description"
                            control={methods.control}
                            forminput
                            value={mutualFundsSection.formValues.description}
                            onChange={(e) => mutualFundsSection.handleInputChange("description", e.target.value)}
                        />
                        <RoundedTextField
                            name="date"
                            label="Date"
                            type="date"
                            control={methods.control}
                            forminput
                            value={mutualFundsSection.formValues.date}
                            onChange={(e) => mutualFundsSection.handleInputChange("date", e.target.value)}
                        />
                        <RoundedTextField
                            name="value"
                            label="Value"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={mutualFundsSection.formValues.value}
                            onChange={(e) => mutualFundsSection.handleInputChange("value", e.target.value)}
                        />
                        <RoundedTextField
                            name="location"
                            label="Location"
                            placeholder="Location"
                            control={methods.control}
                            forminput
                            value={mutualFundsSection.formValues.location}
                            onChange={(e) => mutualFundsSection.handleInputChange("location", e.target.value)}
                        />
                    </CalculatorSection>

                    <CalculatorSection
                        title="Other Investments"
                        panelId="panel4"
                        expanded={expandedPanel === "panel4"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (otherInvestmentsSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={otherInvestmentsSection.data}
                        onDelete={otherInvestmentsSection.handleDelete}
                        itemAmountKey="value"
                        itemTitle={(item) => item.name}
                        mobile={true}
                    >
                        <RoundedTextField
                            name="name"
                            label="Investment Name *"
                            placeholder="Investment Name"
                            control={methods.control}
                            forminput
                            value={otherInvestmentsSection.formValues.name}
                            onChange={(e) => otherInvestmentsSection.handleInputChange("name", e.target.value)}
                        />
                        <RoundedTextField
                            name="description"
                            label="Description/Account Number"
                            placeholder="Description"
                            control={methods.control}
                            forminput
                            value={otherInvestmentsSection.formValues.description}
                            onChange={(e) => otherInvestmentsSection.handleInputChange("description", e.target.value)}
                        />
                        <RoundedTextField
                            name="date"
                            label="Date"
                            type="date"
                            control={methods.control}
                            forminput
                            value={otherInvestmentsSection.formValues.date}
                            onChange={(e) => otherInvestmentsSection.handleInputChange("date", e.target.value)}
                        />
                        <RoundedTextField
                            name="value"
                            label="Value"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={otherInvestmentsSection.formValues.value}
                            onChange={(e) => otherInvestmentsSection.handleInputChange("value", e.target.value)}
                        />
                        <RoundedTextField
                            name="location"
                            label="Location"
                            placeholder="Location"
                            control={methods.control}
                            forminput
                            value={otherInvestmentsSection.formValues.location}
                            onChange={(e) => otherInvestmentsSection.handleInputChange("location", e.target.value)}
                        />
                    </CalculatorSection>

                    <CalculatorSection
                        title="Real Estate property"
                        panelId="panel5"
                        expanded={expandedPanel === "panel5"}
                        onToggle={handleAccordionToggle}
                        onClose={() => setExpandedPanel(null)}
                        onUpdate={() => {
                            if (realEstateSection.handleUpdate()) setExpandedPanel(null);
                        }}
                        data={realEstateSection.data}
                        onDelete={realEstateSection.handleDelete}
                        itemAmountKey="value"
                        itemTitle={(item) => item.name}
                        mobile={true}
                    >
                        <RoundedTextField
                            name="name"
                            label="Property Name *"
                            placeholder="Property Name"
                            control={methods.control}
                            forminput
                            value={realEstateSection.formValues.name}
                            onChange={(e) => realEstateSection.handleInputChange("name", e.target.value)}
                        />
                        <RoundedTextField
                            name="description"
                            label="Description/Account Number"
                            placeholder="Description"
                            control={methods.control}
                            forminput
                            value={realEstateSection.formValues.description}
                            onChange={(e) => realEstateSection.handleInputChange("description", e.target.value)}
                        />
                        <RoundedTextField
                            name="date"
                            label="Date"
                            type="date"
                            control={methods.control}
                            forminput
                            value={realEstateSection.formValues.date}
                            onChange={(e) => realEstateSection.handleInputChange("date", e.target.value)}
                        />
                        <RoundedTextField
                            name="value"
                            label="Value"
                            placeholder={formatPrice(5028480)}
                            control={methods.control}
                            isAmount
                            forminput
                            value={realEstateSection.formValues.value}
                            onChange={(e) => realEstateSection.handleInputChange("value", e.target.value)}
                        />
                        <RoundedTextField
                            name="location"
                            label="Location"
                            placeholder="Location"
                            control={methods.control}
                            forminput
                            value={realEstateSection.formValues.location}
                            onChange={(e) => realEstateSection.handleInputChange("location", e.target.value)}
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

export default MobileZakatInvestment;
