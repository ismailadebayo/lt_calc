"use client";
import React from "react";
import { RButton } from "../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Image from "next/image";

interface NetWorthOptionsProps {
  handleNext: () => void;
  methods: UseFormReturn<any>;
}

const NetWorthOptions: React.FC<NetWorthOptionsProps> = ({ handleNext }) => {
  return (
    <div className="flex flex-row w-full max-w-5xl mx-auto px-8 pb-12 items-center justify-between gap-12">
      <div>
        <Image
          width={350}
          height={350}
          src="https://res.cloudinary.com/dakj5jauf/image/upload/v1778396454/f000d395-b0c1-4199-a26a-c86869d075cf_badkxu.jpg"
          alt="Networth"
          className="max-w-[450px] lg:w-[800px] rounded-xl object-contain border-0 rounded-xl"
        />
      </div>

      <div className="text-center flex flex-col items-center justify-center">
        <h1 className="text-[42px] font-bold text-[#BF0401] mb-6 leading-tight">
          Assess your Networth!
        </h1>

        <p className="text-[20px] text-[#505050] mb-6 max-w-[600px] leading-relaxed">
          Your networth is the value of your total assets after deducting all your liabilities. Click the start button when ready
        </p>

        <div className="w-full max-w-[400px]">
          <RButton
            onClick={handleNext}
            fullWidth
            danger
            style={{ height: "60px", borderRadius: "30px", fontSize: "18px" }}
          >
            Get Started
          </RButton>
        </div>
      </div>
    </div>
  );
};

export default NetWorthOptions;
