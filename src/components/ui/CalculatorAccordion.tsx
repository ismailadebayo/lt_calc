"use client";
import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import AddButton from "./add";

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  backgroundColor: "#F0F0F0",
  boxShadow: "none",
  padding: `${theme.spacing(1.125)} 0`,
  "&:before": {
    display: "none",
  },
}));

const StyledAccordionSummary = styled(AccordionSummary)(({}) => ({
  paddingLeft: 0,
  paddingRight: 0,
  ".MuiAccordionSummary-expandIconWrapper": {
    transform: "none !important", // Prevent rotation
  },
}));

interface CalculatorAccordionProps {
  title: React.ReactNode;
  subtitle?: string;
  expanded: boolean;
  onChange: (event: React.SyntheticEvent, expanded: boolean) => void;
  children: React.ReactNode;
  items?: React.ReactNode;
  mobile?: boolean;
}

export const CalculatorAccordion: React.FC<CalculatorAccordionProps> = ({
  title,
  subtitle,
  expanded,
  onChange,
  children,
  items,
  mobile = false,
}) => {
  return (
    <StyledAccordion
      disableGutters
      expanded={expanded}
      onChange={onChange}
    >
      <StyledAccordionSummary
        expandIcon={!expanded && <AddButton mobile={mobile} />}
      >
        <Box>
          <Typography sx={{ fontWeight: 500 }}>{title}</Typography>
          {subtitle && (
            <Typography
              variant="caption"
              sx={{ color: "#505050" }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
      </StyledAccordionSummary>
      <AccordionDetails sx={{ px: 0 }}>{children}</AccordionDetails>
      {items}
    </StyledAccordion>
  );
};
