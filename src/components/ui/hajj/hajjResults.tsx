"use client";
import React, { useState } from "react";
import { RButton } from "../../nav/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { formatPrice } from "@/utils/formatPrice";
import { CircularProgress } from "@mui/material";
import {
  useHajjTotals,
  useHajjSavingsCalculation,
} from "@/hooks/useCalculators";
import { downloadResults, generateFilename } from "@/utils/downloadResults";

import { HajjFormValues } from "@/types/calculator";
import { UseFormReturn } from "react-hook-form";

interface HajjResultsProps {
  handleNext: () => void;
  handleBack: () => void;
  // handleReset: () => void;
  methods: UseFormReturn<HajjFormValues>;
}

const HajjResults: React.FC<HajjResultsProps> = ({
  // handleNext,
  handleBack,
  // handleReset,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const { package: hajjPackage, cost, monthlyContribution } = useHajjTotals();

  const { expectedWithdrawalDate, finalHajjCost, oneYearContribution } =
    useHajjSavingsCalculation();

  const formattedDate =
    expectedWithdrawalDate && !isNaN(expectedWithdrawalDate.getTime())
      ? expectedWithdrawalDate.toLocaleDateString("en-GB", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Date not available";

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadResults({
        filename: generateFilename('hajj_savings_plan'),
        elementId: 'hajj-results',
        format: 'pdf',
        orientation: 'portrait',
      });
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download report. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-[1000px] py-[40px] items-center justify-center px-4 z-10">
      <div id="hajj-results" className="w-full bg-[#FAFAFA] rounded-[40px] p-8 lg:p-12 shadow-sm border border-[#F0F0F0]">
        <Box sx={{ mb: 6 }}>
          <Typography sx={{ fontSize: "14px", color: "#505050", mb: 1 }}>
            Hajj Plan
          </Typography>
          <Typography
            sx={{ fontSize: "32px", fontWeight: "700", color: "#1B1B1B" }}
          >
            {hajjPackage || "Not Selected"}
          </Typography>
        </Box>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 mb-10">
          <div>
            <Typography sx={{ fontSize: "14px", color: "#505050", mb: 1 }}>
              Hajj Cost
            </Typography>
            <Typography
              sx={{ fontSize: "24px", fontWeight: "600", color: "#1B1B1B" }}
            >
              {formatPrice(cost)}
            </Typography>
          </div>
          <div>
            <Typography sx={{ fontSize: "14px", color: "#505050", mb: 1 }}>
              Your total contribution for 12 months
            </Typography>
            <Typography
              sx={{ fontSize: "24px", fontWeight: "600", color: "#1B1B1B" }}
            >
              {formatPrice(oneYearContribution)}
            </Typography>
          </div>
          <div>
            <Typography sx={{ fontSize: "14px", color: "#505050", mb: 1 }}>
              Hajj Cost at time of Journey
            </Typography>
            <Typography
              sx={{ fontSize: "24px", fontWeight: "600", color: "#1B1B1B" }}
            >
              {formatPrice(finalHajjCost)}
            </Typography>
          </div>
          <div>
            <Typography sx={{ fontSize: "14px", color: "#505050", mb: 1 }}>
              Estimated monthly payment
            </Typography>
            <Typography
              sx={{ fontSize: "24px", fontWeight: "600", color: "#1B1B1B" }}
            >
              {formatPrice(monthlyContribution)}
            </Typography>
          </div>
        </div>

        <div className="w-full bg-[#FFD4D4] rounded-[20px] p-8 mb-8">
          <Typography sx={{ fontSize: "14px", color: "#505050", mb: 1 }}>
            Expected Withdrawal Year
          </Typography>
          <Typography
            sx={{ fontSize: "28px", fontWeight: "600", color: "#1B1B1B" }}
          >
            {formattedDate}
          </Typography>
        </div>

        <Box sx={{ mb: 6 }}>
          <Typography
            sx={{
              fontWeight: 300,
              fontSize: "12px",
              color: "#505050",
              textAlign: "left",
              lineHeight: "1.6",
            }}
          >
            Disclaimer: This calculator is an approximation of expectations
            based on assumptions which may not be exactly the same as actual
            investment returns. The calculator&apos;s results are for information
            only
          </Typography>
        </Box>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center flex-wrap gap-4 mt-6">
        <RButton
          onClick={handleBack}
          variant="outlined"
          danger
          style={{
            width: "160px",
            height: "50px",
            borderRadius: "25px",
          }}
        >
          Back
        </RButton>
        <RButton
          onClick={handleDownload}
          danger
          disabled={isDownloading}
          style={{
            width: "200px",
            height: "50px",
            borderRadius: "25px",
          }}
        >
          {isDownloading ? (
            <>
              <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
              Downloading...
            </>
          ) : (
            'Download Report'
          )}
        </RButton>
        {/* <button
          onClick={handleReset}
          className="bg-transparent border-none text-[14px] text-[#505050] py-2 hover:text-[#BF0401] transition-colors"
        >
          Start Over
        </button> */}
        <a
          href="https://lotuscapitallimited.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-transparent border-none text-[20px] text-[#BF0401] py-2 hover:text-[#8B0301] transition-colors font-semibold"
        >
          Start Investing →
        </a>
      </div>
    </div>
  );
};

export default HajjResults;
