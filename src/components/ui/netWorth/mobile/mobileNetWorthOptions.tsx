"use client";
import React from "react";
import { RButton } from "../../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Image from "next/image";

interface MobileNetWorthOptionsProps {
  handleNext: () => void;
  methods: UseFormReturn<any>;
}

const MobileNetWorthOptions: React.FC<MobileNetWorthOptionsProps> = ({
  handleNext,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
      <Image
        width={300}
        height={180}
        src="https://res.cloudinary.com/dakj5jauf/image/upload/v1778396454/f000d395-b0c1-4199-a26a-c86869d075cf_badkxu.jpg"
        alt="Net Worth"
        className="max-w-[450px] lg:w-[800px] mb-9 rounded-xl"
      />

      <h1 className="text-[28px] font-bold text-[#BF0401] mb-4 leading-tight">
        Assess your Networth!
      </h1>

      <p className="text-[16px] text-[#505050] mb-8 leading-relaxed">
        Your networth is the value of your total assets after deducting all your liabilities. Click the start button when ready
      </p>

      <div className="w-full">
        <RButton
          onClick={handleNext}
          fullWidth
          danger
          style={{ height: "52px", borderRadius: "26px" }}
        >
          Get Started
        </RButton>
      </div>
    </div>
  );
};

export default MobileNetWorthOptions;
