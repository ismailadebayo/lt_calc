import React from "react";
import { RButton } from '../../nav/Button';
import PricingCard from "../pricingCard";
import { UseFormReturn } from "react-hook-form";
import { HajjFormValues } from "@/types/calculator";
import { hajjPackages } from "@/config/hajj.config";

const pricingData = [
    {
        title: 'Basic',
        price: hajjPackages.basic.price.toLocaleString('en-NG', { style: 'currency', currency: 'NGN' }),
        rawPrice: hajjPackages.basic.price,
        features: [
            'Three Star Hotel (4 in a room)',
            'Breakfast & Dinner Tickets',
            'B-Tent',
            'Hajj Visa',
            'Medical expenses',
            'Mini Banking Service',
            'Guided Tours/Ziyarat',
            'Seminars/ Lectures and Souvenirs',
            'Flight Cost inclusive',
        ],
        isHighlighted: false,
        color: '#FFFFFF',
        priceColor: '#272727',
    },
    {
        title: 'Intermediate',
        price: hajjPackages.intermediate.price.toLocaleString('en-NG', { style: 'currency', currency: 'NGN' }),
        rawPrice: hajjPackages.intermediate.price,
        features: [
            'Three Star Hotel (3 in a room)',
            'Breakfast & Dinner Tickets',
            'A Tent',
            'Hajj Visa',
            'Medical expenses',
            'Mini Banking Service',
            'Guided Tours/Ziyarat',
            'Seminars/ Lectures and Souvenirs',
            'Flight Cost inclusive',
        ],
        isHighlighted: true,
        color: '#272727',
        priceColor: '#FFFFFF'
    },
    {
        title: 'Premium',
        price: hajjPackages.premium.price.toLocaleString('en-NG', { style: 'currency', currency: 'NGN' }),
        rawPrice: hajjPackages.premium.price,
        features: [
            'Five Star Hotel (3 in a room)',
            'Breakfast & Dinner Tickets',
            'A Tent',
            'Hajj Visa',
            'Medical expenses',
            'Mini Banking Service',
            'Guided Tours/Ziyarat',
            'Seminars/ Lectures and Souvenirs',
            'Flight Cost inclusive',
        ],
        isHighlighted: false,
        color: '#BF0401',
        priceColor: '#FFFFFF',
    },
];


interface HajjExpensesProps {
    handleNext: () => void;
    handleBack: () => void;
    methods: UseFormReturn<HajjFormValues>;
}

const HajjExpenses: React.FC<HajjExpensesProps> = ({
    handleNext,
    handleBack,
    methods
}) => {

    const [selectedPlan, setSelectedPlan] = React.useState<string>(methods.getValues("package") || "");
    
    const handleSelectPlan = (title: string, rawPrice: number) => {
        setSelectedPlan(title);
        methods.setValue("package", title);
        // Store the raw numeric value directly
        methods.setValue("cost", rawPrice.toString());
    }; 

    return (
        <div className="flex flex-row py-[20px] items-center justify-center">
            <div className="w-full">
                <div className="pb-6 w-full flex flex-col items-center">
                    <h2 className="text-[24px] w-[340px] font-[500] pb-4 text-[#000] leading-[25px] text-center">Select Package</h2>
                    <div className="flex w-full flex-col items-center justify-center py-20">
                        <div className="card w-full flex justify-content-center">
                            {pricingData.map((plan) => (
                                <div key={plan.title} className="cursor-pointer" onClick={() => handleSelectPlan(plan.title, plan.rawPrice)}>
                                    <PricingCard
                                        title={plan.title}
                                        price={plan.price}
                                        features={plan.features}
                                        isHighlighted={selectedPlan === plan.title}
                                        color={plan.color}
                                        priceColor={plan.priceColor}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mr-0 w-[270px] flex justify-between">
                        <RButton onClick={handleBack} variant="outlined" mdWidth>Back</RButton>
                        <RButton onClick={handleNext} variant="contained" mdWidth>Start</RButton>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default HajjExpenses;
