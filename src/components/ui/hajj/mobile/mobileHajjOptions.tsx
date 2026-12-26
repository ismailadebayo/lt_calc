import React from "react";
import { RButton } from "../../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import Box from "@mui/material/Box";
import Image from "next/image";

interface MobileHajjOptionsProps {
  open: boolean;
  handleOpen: () => void;
  handleClose: () => void;
  methods: UseFormReturn;
  handleOptionSelect: (option: "investment" | "contribution") => void;
}

const MobileHajjOptions: React.FC<MobileHajjOptionsProps> = ({
  handleOptionSelect,
}) => {
  return (
    <div className="flex flex-col w-full px-6 py-10 items-center justify-center text-center">
      <div className="mb-8">
        <Image
          width={300}
          height={194}
          src="https://res.cloudinary.com/dakj5jauf/image/upload/v1778392985/hajj-1_vovljc.jpg"
          alt="HAJJ"
          className="w-80 h-auto object-contain rounded-xl"
          priority
        />
      </div>
      <div className="w-full max-w-sm">
        <div className="pb-8 space-y-4">
          <h2 className="text-2xl font-bold text-[#BF0401] leading-tight mx-auto px-4">
            Plan Your Path to Hajj!
          </h2>
          <p className="text-sm font-normal text-[#505050] leading-relaxed px-2">
            Calculate your Monthly Investment or the number of Monthly Contributions to make your your next Hajj
          </p>
        </div>
        <Box className="space-y-4 w-full px-2">
          <RButton
            onClick={() => handleOptionSelect("investment")}
            fullWidth
            danger
            style={{ height: "52px" }}
          >
            Calculate monthly investment
          </RButton>
          {/* <RButton
            onClick={() => handleOptionSelect("contribution")}
            fullWidth
            danger
            variant="outlined"
            style={{ height: "52px" }}
          >
            Calculate monthly contribution
          </RButton> */}
        </Box>
      </div>
    </div>
  );
};

export default MobileHajjOptions;
