"use client";
import React, { useState, useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { RButton } from "../../nav/Button";
import { NetWorthFormValues } from "@/types/calculator";
import { formatPrice } from "@/utils/formatPrice";
import { useTotals, useNetWorthDetailedTotals } from "@/hooks/useCalculators";
import { CircularProgress } from "@mui/material";
import InfoCard from "../infoCard";
import ListItem from "../listItem";
import { Divider } from "@mui/material";
import { downloadResults, generateFilename } from "@/utils/downloadResults";

interface NetWorthResultsProps {
  handleNext: () => void;
  handleBack: () => void;
  // handleReset: () => void;
  methods: UseFormReturn<NetWorthFormValues>;
}

const NetWorthResults: React.FC<NetWorthResultsProps> = ({
  handleBack,
  // handleReset,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const { totalAssets, totalLiabilities, netWorth, classification } = useTotals();
  const detailed = useNetWorthDetailedTotals();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const getNetWorthColor = () => {
    if (netWorth > 0) return "#044c41";
    if (netWorth < 0) return "#BF0401";
    return "#272727";
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadResults({
        filename: generateFilename('net_worth_report'),
        elementId: 'net-worth-results',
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

  if (!isMounted) return null;

  return (
    <div className="flex flex-col items-center w-full max-w-[1200px] py-10 px-4">
      <div id="net-worth-results" className="w-full bg-white rounded-[40px] p-8 lg:p-12 shadow-sm border border-[#F0F0F0]">
        <h2 className="text-[32px] font-bold text-center text-[#272727] mb-12">
          Your Networth Summary
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="flex flex-col items-center p-6 bg-[#F9F9F9] rounded-3xl">
            <p className="text-sm text-[#505050] mb-2 uppercase tracking-tight">Total Assets</p>
            <p className="text-xl font-bold text-[#272727]">{formatPrice(totalAssets)}</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-[#F9F9F9] rounded-3xl">
            <p className="text-sm text-[#505050] mb-2 uppercase tracking-tight">Total Liabilities</p>
            <p className="text-xl font-bold text-[#BF0401]">{formatPrice(totalLiabilities)}</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-[#272727] rounded-3xl text-white md:col-span-2">
            <p className="text-sm opacity-80 mb-1 uppercase tracking-wider">{classification}</p>
            <p className="text-3xl font-bold" style={{ color: getNetWorthColor() === "#272727" ? "white" : "inherit" }}>
                {formatPrice(netWorth)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <InfoCard title="Cash & Bank" titleColor="#272727">
              <ListItem label="Cash in Hand" value={formatPrice(detailed.cash.cashInHand)} />
              <Divider />
              <ListItem label="Cash in Bank" value={formatPrice(detailed.cash.cashInBank)} />
              <Divider />
              <ListItem label="Deposits" value={formatPrice(detailed.cash.deposits)} />
              <Divider />
              <ListItem label="Loans Given" value={formatPrice(detailed.cash.loans)} />
            </InfoCard>

            <InfoCard title="Investments" titleColor="#272727">
              <ListItem label="Shares" value={formatPrice(detailed.investments.shares)} />
              <Divider />
              <ListItem label="Pensions" value={formatPrice(detailed.investments.pensions)} />
              <Divider />
              <ListItem label="Mutual Funds" value={formatPrice(detailed.investments.mutualFunds)} />
              <Divider />
              <ListItem label="Other Investments" value={formatPrice(detailed.investments.otherInvestments)} />
              <Divider />
              <ListItem label="Real Estate" value={formatPrice(detailed.investments.realEstate)} />
            </InfoCard>
          </div>

          <div className="space-y-6">
            <InfoCard title="Personal Assets" titleColor="#272727">
              <ListItem label="Vehicles" value={formatPrice(detailed.assets.vehicles)} />
              <Divider />
              <ListItem label="Home Furnishings" value={formatPrice(detailed.assets.furnishings)} />
              <Divider />
              <ListItem label="Jewelry" value={formatPrice(detailed.assets.jewelry)} />
              <Divider />
              <ListItem label="Trade Inventory" value={formatPrice(detailed.assets.tradeInventory)} />
              <Divider />
              <ListItem label="Other Assets" value={formatPrice(detailed.assets.otherAssets)} />
            </InfoCard>

            <InfoCard title="Liabilities" titleColor="#BF0401">
              <ListItem label="Mortgage" value={formatPrice(detailed.liabilities.mortgage)} />
              <Divider />
              <ListItem label="Borrowed Money" value={formatPrice(detailed.liabilities.borrowedMoney)} />
              <Divider />
              <ListItem label="Goods on Credit" value={formatPrice(detailed.liabilities.goodsBoughtOnCredit)} />
              <Divider />
              <ListItem label="Taxes Due" value={formatPrice(detailed.liabilities.taxesDue)} />
              <Divider />
              <ListItem label="Rent Due" value={formatPrice(detailed.liabilities.rentDue)} />
              <Divider />
              <ListItem label="Other Bills" value={formatPrice(detailed.liabilities.otherBills)} />
            </InfoCard>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col items-center gap-6 mt-6">
        <div className="flex justify-center gap-4 w-full">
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
            onClick={handleDownload}
            danger
            disabled={isDownloading}
            style={{
              width: "240px",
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
        </div>

        {/* <button
          onClick={handleReset}
          className="text-[14px] text-[#505050] hover:text-[#BF0401] transition-colors"
        >
          Start Over
        </button> */}
        <a
          href="https://lotuscapitallimited.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[20px] text-[#BF0401] hover:text-[#8B0301] transition-colors font-semibold"
        >
          Start Investing →
        </a>
      </div>
    </div>
  );
};

export default NetWorthResults;
