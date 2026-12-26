"use client";
import React from "react";
import Box from "@mui/material/Box";
import Image from "next/image";
import { RButton } from "../nav/Button";

interface CalculatorFormProps {
  onClose: () => void;
  onUpdate: () => void;
  children: React.ReactNode;
  buttonLabel?: string;
  mobile?: boolean;
}

export const CalculatorForm: React.FC<CalculatorFormProps> = ({
  onClose,
  onUpdate,
  children,
  buttonLabel = "Update",
  mobile = false,
}) => {
  return (
    <Box
      sx={{
        px: "15px",
        py: "10px",
        pr: mobile ? "15px" : "50px",
        backgroundColor: "#F8F8F8",
        borderRadius: "16px",
        position: "relative",
        width: "100%",
        maxWidth: mobile ? "100%" : "446px",
      }}
    >
      <Image
        width={23}
        height={23}
        src="/assets/images/exit.png"
        alt="Close"
        className="absolute cursor-pointer right-2 top-2 z-10"
        onClick={onClose}
      />

      {children}

      <RButton
        style={{ display: "block", marginTop: "10px" }}
        onClick={onUpdate}
        danger
        mdWidth
      >
        {buttonLabel}
      </RButton>
    </Box>
  );
};
