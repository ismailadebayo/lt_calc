"use client";
import React from "react";
import { RButton } from "../../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/material";
import Image from "next/image";

interface MobileHajjIntroProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn;
}

const MobileHajjIntro: React.FC<MobileHajjIntroProps> = ({
  handleNext,
  handleBack,
}) => {
  return (
    <div className="flex flex-col w-full px-6 py-8 items-center">
      <div className="w-full max-w-sm mb-6 flex justify-center">
        {/* <div className="w-full h-64 flex items-center justify-center rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden p-4">
          <Image
            width={240}
            height={233}
            src="/assets/images/HajjHero.png"
            alt="HAJJ"
            className="w-full h-full object-contain"
          />
        </div> */}
        <div className="max-h-[500px]">
          <Image width={400} height={414} src="https://res.cloudinary.com/dakj5jauf/image/upload/v1778392990/hajj-5_co57jd.png" alt="hajj" className="max-w-[450px] lg:w-[500px] rounded-xl" />
        </div>
      </div>

      <div className="w-full max-w-sm space-y-6">
        <h2 className="text-xl font-semibold text-center leading-tight">
          Calculate your monthly investment
        </h2>

        <Box className="space-y-4">
          <Typography className="text-sm font-light leading-relaxed text-justify text-[#505050]">
            This calendar is an approximation of expenses based on assumptions
            which may not be exactly the same as actual investment returns. The
            calculator&apos;s results are for information purpose only and does
            not constitute a legal contract
          </Typography>
          <Typography className="text-sm font-light leading-relaxed text-justify text-[#505050]">
            Based on our last survey of hajj operators in Nigeria in {new Date().getFullYear()}, the
            average estimated costs for hajj for basic, intermediate and premium
            packages have been provided in this calculator to ease your
            planning.
          </Typography>
          <Typography className="text-sm font-light leading-relaxed text-center text-[#505050] italic">
            Please note that the actual cost of hajj may vary depending on your
            chosen operator, the amenities covered in your package and your
            expected travel date.
          </Typography>
        </Box>

        <div className="flex gap-3 w-full pt-4">
          <RButton
            onClick={handleBack}
            danger
            variant="outlined"
            style={{ flex: 1, height: "48px" }}
          >
            Back
          </RButton>
          <RButton
            onClick={handleNext}
            danger
            style={{ flex: 1, height: "48px" }}
          >
            Start
          </RButton>
        </div>
      </div>
    </div>
  );
};

export default MobileHajjIntro;
