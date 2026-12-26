'use client';
import React from "react";
import { RButton } from '../../nav/Button';
import { RoundedTextField } from "@/components/input/Input";
// import { Typography } from "@mui/material";
import { UseFormReturn } from "react-hook-form";


interface HajjMonthlyContributionsProps {
    handleNext: () => void;
    handleBack: () => void;
    methods: UseFormReturn;
}

const HajjMonthlyContributions: React.FC<HajjMonthlyContributionsProps> = ({
    handleNext,
    handleBack,
    methods
}) => {


    return (
        <div className="flex flex-row w-[495px] py-[40px] items-center justify-center">
            <div className="w-full">
                <div className="pb-6 w-full flex flex-col items-center">
                    <h2 className="text-[24px] w-[340px] font-[500] pb-4 text-[#000] leading-[25px] text-center">Monthly Contributions</h2>
                    <div className="flex w-full flex-col items-center justify-center py-10 pb-40">
                        <div className="w-full max-w-sm space-y-12 mb-16">
                               <RoundedTextField
                                    name="monthlyContribution"
                                    label="How much can you contribute monthly?"
                                    placeholder="50,000"
                                    control={methods.control}
                                    isAmount
                                    variant="big"
                                ></RoundedTextField>
                        </div>
                    </div>
                    <div className="mr-0 w-[270px] flex justify-between mt-40">
                        <RButton onClick={handleBack} variant="outlined" mdWidth>Back</RButton>
                        <RButton onClick={handleNext} variant="contained" mdWidth>Start</RButton>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default HajjMonthlyContributions;
