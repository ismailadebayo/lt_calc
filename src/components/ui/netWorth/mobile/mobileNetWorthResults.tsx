"use client";
import React, { useState, useEffect } from "react";
import { RButton } from "../../../nav/Button";
import { formatPrice } from "@/utils/formatPrice";
import { Divider, CircularProgress } from "@mui/material";
import { useTotals, useNetWorthDetailedTotals } from "@/hooks/useCalculators";
import InfoCard from "../../infoCard";
import ListItem from "../../listItem";
import { downloadResults, generateFilename } from "@/utils/downloadResults";

import { UseFormReturn } from "react-hook-form";
import { NetWorthFormValues } from "@/types/calculator";

interface MobileNetWorthResultsProps {
  handleNext: () => void;
  handleBack: () => void;
  // handleReset: () => void;
  methods: UseFormReturn<NetWorthFormValues>;
}

const MobileNetWorthResults: React.FC<MobileNetWorthResultsProps> = ({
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
    if (netWorth > 0) return "#065F46";
    if (netWorth < 0) return "#7f1a1a";
    return "#374151";
  };

  const getNetWorthBg = () => {
    if (netWorth > 0) return "bg-green-50";
    if (netWorth < 0) return "bg-red-50";
    return "bg-gray-100"; 
  };

  const getClassificationTextColor = () => {
    if (netWorth > 0) return "text-emerald-700";
    if (netWorth < 0) return "text-red-700";
    return "text-gray-600";
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadResults({
        filename: generateFilename('net_worth_report'),
        elementId: 'mobile-net-worth-results',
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
    <div className="flex flex-col items-center w-full pb-10 px-4">
      <div id="mobile-net-worth-results" className="w-full bg-white rounded-3xl p-6 shadow-sm border border-[#F0F0F0] mb-6">
        <h2 className="text-[20px] font-bold text-center text-[#272727] mb-8">
            Networth Summary
        </h2>
        
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex justify-between items-center px-2">
            <span className="text-[#505050] text-[12px] uppercase">Total Assets</span>
            <span className="text-[#272727] font-bold text-[14px]">{formatPrice(totalAssets)}</span>
          </div>
          <div className="flex justify-between items-center px-2">
            <span className="text-[#505050] text-[12px] uppercase">Total Liabilities</span>
            <span className="text-[#BF0401] font-bold text-[14px]">{formatPrice(totalLiabilities)}</span>
          </div>
          <Divider />
          <div className={`${getNetWorthBg()} rounded-2xl p-6 text-center mt-2`}>
            <p className={`${getClassificationTextColor()} text-[10px] uppercase mb-1 tracking-widest opacity-70`}>{classification}</p>
            <p className="text-[28px] font-bold" style={{ color: getNetWorthColor() }}>
                {formatPrice(netWorth)}
            </p>
          </div>
        </div>

        <div className="space-y-6 mb-8">
          <InfoCard title="Cash & Bank" titleColor="#272727">
            <ListItem label="Cash in Hand" value={formatPrice(detailed.cash.cashInHand)} />
            <Divider />
            <ListItem label="Cash in Bank" value={formatPrice(detailed.cash.cashInBank)} />
            <Divider />
            <ListItem label="Deposits" value={formatPrice(detailed.cash.deposits)} />
            <Divider />
            <ListItem label="Loans Given" value={formatPrice(detailed.cash.loans)} />
          </InfoCard>

          <InfoCard title="Personal Assets" titleColor="#272727">
            <ListItem label="Vehicles" value={formatPrice(detailed.assets.vehicles)} />
            <Divider />
            <ListItem label="Furnishings" value={formatPrice(detailed.assets.furnishings)} />
            <Divider />
            <ListItem label="Jewelry" value={formatPrice(detailed.assets.jewelry)} />
            <Divider />
            <ListItem label="Inventory" value={formatPrice(detailed.assets.tradeInventory)} />
            <Divider />
            <ListItem label="Others" value={formatPrice(detailed.assets.otherAssets)} />
          </InfoCard>

          <InfoCard title="Investments" titleColor="#272727">
            <ListItem label="Shares" value={formatPrice(detailed.investments.shares)} />
            <Divider />
            <ListItem label="Pensions" value={formatPrice(detailed.investments.pensions)} />
            <Divider />
            <ListItem label="Mutual Funds" value={formatPrice(detailed.investments.mutualFunds)} />
            <Divider />
            <ListItem label="Other" value={formatPrice(detailed.investments.otherInvestments)} />
            <Divider />
            <ListItem label="Real Estate" value={formatPrice(detailed.investments.realEstate)} />
          </InfoCard>

          <InfoCard title="Liabilities" titleColor="#BF0401">
            <ListItem label="Mortgage" value={formatPrice(detailed.liabilities.mortgage)} />
            <Divider />
            <ListItem label="Borrowed" value={formatPrice(detailed.liabilities.borrowedMoney)} />
            <Divider />
            <ListItem label="Credit Goods" value={formatPrice(detailed.liabilities.goodsBoughtOnCredit)} />
            <Divider />
            <ListItem label="Taxes" value={formatPrice(detailed.liabilities.taxesDue)} />
            <Divider />
            <ListItem label="Rent" value={formatPrice(detailed.liabilities.rentDue)} />
            <Divider />
            <ListItem label="Bills" value={formatPrice(detailed.liabilities.otherBills)} />
          </InfoCard>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 w-full">
        <RButton
          onClick={handleDownload}
          fullWidth
          danger
          disabled={isDownloading}
          style={{ height: "48px", borderRadius: "24px" }}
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
          style={{
            height: "48px",
            borderRadius: "24px",
            backgroundColor: "#FFF",
          }}
        >
          Back
        </RButton>

        {/* <button
          onClick={handleReset}
          className="text-[14px] text-[#505050] text-center mt-2"
        >
          Start Over
        </button> */}
        <a
          href="https://lotuscapitallimited.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[14px] text-[#BF0401] text-center mt-2 hover:text-[#8B0301] transition-colors font-semibold block"
        >
          Start Investing →
        </a>
      </div>
    </div>
  );
};

export default MobileNetWorthResults;
