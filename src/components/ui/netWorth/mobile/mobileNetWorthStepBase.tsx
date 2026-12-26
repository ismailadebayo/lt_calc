"use client";
import React from "react";
import Image from "next/image";
import { RButton } from "../../../nav/Button";

interface MobileNetWorthStepBaseProps {
  illustration: string;
  title: string;
  children: React.ReactNode;
  handleNext: () => void;
  handleBack: () => void;
  nextLabel?: string;
}

const MobileNetWorthStepBase: React.FC<MobileNetWorthStepBaseProps> = ({
  illustration,
  title,
  children,
  handleNext,
  handleBack,
  nextLabel = "Continue",
}) => {
  return (
    <div className="flex flex-col w-full pb-10">
      <div className="mb-6 flex justify-center">
          <Image
            width={300}
            height={150}
            src={illustration}
            alt={title}
            className="max-w-[450px] lg:w-[800px] mb-9 rounded-xl"
          />
      </div>

      <div className="w-full">
        <h2 className="text-[22px] font-bold text-[#272727] mb-6 px-1">
          {title}
        </h2>

        <div className="w-full">
          {children}
        </div>

        <div className="flex gap-4 mt-8">
          <RButton
            onClick={handleBack}
            variant="outlined"
            fullWidth
            danger
            style={{
              height: "50px",
              borderRadius: "25px",
              backgroundColor: "#FFF",
            }}
          >
            Back
          </RButton>
          <RButton
            onClick={handleNext}
            fullWidth
            danger
            style={{
              height: "50px",
              borderRadius: "25px",
            }}
          >
            {nextLabel}
          </RButton>
        </div>
      </div>
    </div>
  );
};

export default MobileNetWorthStepBase;
