"use client";
import React from "react";
import Image from "next/image";
import { RButton } from "../../nav/Button";

interface NetWorthStepBaseProps {
  illustration: string;
  title: string;
  children: React.ReactNode;
  handleNext: () => void;
  handleBack: () => void;
  nextLabel?: string;
}

const NetWorthStepBase: React.FC<NetWorthStepBaseProps> = ({
  illustration,
  title,
  children,
  handleNext,
  handleBack,
  nextLabel = "Continue",
}) => {
  return (
    <div className="flex flex-row w-full w-full max-w-5xl mx-auto px-8 py-12 items-center gap-12 items-top justify-between">
      {/* Left Illustration */}
      <div className="w-[450px] shrink-0 sticky top-10">
        <div className="w-full h-[450px] flex items-center justify-center overflow-hidden p-10">
          <Image
            width={450}
            height={350}
            src={illustration}
            alt={title}
            className="max-w-[450px] lg:w-[800px] mb-9 rounded-xl"
          />
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 max-w-[600px]">
        <h2 className="text-[28px] font-bold text-[#272727] mb-8">{title}</h2>

        <div className="space-y-0 text-[#272727]">{children}</div>

        <div className="flex gap-4 mt-12 pb-10">
          <RButton
            onClick={handleBack}
            variant="outlined"
            danger
            style={{
              width: "160px",
              height: "50px",
              borderRadius: "25px",
              backgroundColor: "#FFF",
            }}
          >
            Back
          </RButton>
          <RButton
            onClick={handleNext}
            danger
            style={{
              width: "180px",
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

export default NetWorthStepBase;
