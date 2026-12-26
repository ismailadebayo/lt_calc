"use client";
import React, { useState } from "react";
import { RButton } from "../../../nav/Button";
import { formatPrice } from "@/utils/formatPrice";
import { CircularProgress } from "@mui/material";
import {
  useHajjTotals,
  useHajjSavingsCalculation,
} from "@/hooks/useCalculators";
import { downloadResults, generateFilename } from "@/utils/downloadResults";

import { HajjFormValues } from "@/types/calculator";
import { UseFormReturn } from "react-hook-form";

interface MobileHajjResultsProps {
  handleNext: () => void;
  handleBack: () => void;
  // handleReset: () => void;
  methods: UseFormReturn<HajjFormValues>;
}

const MobileHajjResults: React.FC<MobileHajjResultsProps> = ({
  // handleNext,
  handleBack,
  // handleReset,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const { package: hajjPackage, monthlyContribution, cost } = useHajjTotals();
  const { expectedWithdrawalDate, finalHajjCost, oneYearContribution } =
    useHajjSavingsCalculation();

  const formattedDate =
    expectedWithdrawalDate && !isNaN(expectedWithdrawalDate.getTime())
      ? expectedWithdrawalDate.toLocaleDateString("en-GB", {
          weekday: "short",
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "Date not available";

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadResults({
        filename: generateFilename('hajj_savings_plan'),
        elementId: 'mobile-hajj-results',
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
    <div className="flex flex-col w-full pb-10 px-4">
      <div id="mobile-hajj-results" className="bg-[#FAFAFA] rounded-3xl p-6 shadow-sm border border-[#F0F0F0] mb-6">
        <div className="mb-6">
          <p className="text-sm text-[#505050] mb-1">Hajj Plan</p>
          <h2 className="text-2xl font-bold text-[#1B1B1B] leading-tight">
            {hajjPackage || "Not Selected"}
          </h2>
        </div>

        <div className="space-y-6 mb-8">
          <div>
            <p className="text-xs text-[#505050] mb-1">Hajj Cost</p>
            <h3 className="text-xl font-semibold text-[#1B1B1B]">
              {formatPrice(cost)}
            </h3>
          </div>
          <div>
            <p className="text-xs text-[#505050] mb-1">
              Your total contribution for 12 months
            </p>
            <h3 className="text-xl font-semibold text-[#1B1B1B]">
              {formatPrice(oneYearContribution)}
            </h3>
          </div>
          <div>
            <p className="text-xs text-[#505050] mb-1">
              Hajj Cost at time of Journey
            </p>
            <h3 className="text-xl font-semibold text-[#1B1B1B]">
              {formatPrice(finalHajjCost)}
            </h3>
          </div>
          <div>
            <p className="text-xs text-[#505050] mb-1">
              Estimated monthly payment
            </p>
            <h3 className="text-xl font-semibold text-[#1B1B1B]">
              {formatPrice(monthlyContribution)}
            </h3>
          </div>
        </div>

        <div className="w-full bg-[#FFD4D4] rounded-2xl p-6 mb-8">
          <p className="text-xs text-[#505050] mb-2">
            Expected Withdrawal Year
          </p>
          <h3 className="text-2xl font-bold text-[#1B1B1B]">{formattedDate}</h3>
        </div>

        <p className="text-left text-[10px] text-[#505050] mb-8 leading-relaxed">
          Disclaimer: This calculator is an approximation of expectations based
          on assumptions which may not be exactly the same as actual investment
          returns. The calculator&apos;s results are for information only
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <RButton
          onClick={handleDownload}
          fullWidth
          danger
          disabled={isDownloading}
          style={{
            height: "48px",
            borderRadius: "24px",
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
        <RButton
          onClick={handleBack}
          variant="outlined"
          fullWidth
          danger
        >
          Back
        </RButton>
        {/* <button
          onClick={handleReset}
          className="bg-transparent border-none text-[14px] text-[#505050] py-2"
        >
          Start Over
        </button> */}
        <a
          href="https://lotuscapitallimited.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-transparent border-none text-center text-[14px] text-[#BF0401] py-2 hover:text-[#8B0301] transition-colors font-semibold"
        >
          Start Investing →
        </a>
      </div>
    </div>
  );
};

export default MobileHajjResults;
