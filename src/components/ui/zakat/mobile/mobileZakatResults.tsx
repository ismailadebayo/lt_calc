import React, { useEffect, useState } from "react";
import { RButton } from "../../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import { Divider, Box, Typography, CircularProgress } from "@mui/material";
import InfoCard from "../../infoCard";
import ListItem from "../../listItem";
import { formatDateTime } from "@/utils/dateUtil";
import { formatPrice } from "@/utils/formatPrice";
import { nisabConfig } from "@/config/nisab.config";
import { useZakatDetailedTotals, useZakatTotals } from "@/hooks/useCalculators";
import { downloadResults, generateFilename } from "@/utils/downloadResults";

interface MobileZakatResultsProps {
  handleNext: () => void;
  handleBack: () => void;
  // handleReset: () => void;
  methods: UseFormReturn;
}

const nisab = nisabConfig.value;

const MobileZakatResults: React.FC<MobileZakatResultsProps> = ({
  handleBack,
  // handleReset,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState(formatDateTime());
  const [isMounted, setIsMounted] = useState(false);
  const totals = useZakatDetailedTotals();
  const {
    totalAssets,
    zakatDue: zakat,
  } = useZakatTotals(nisab);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDateTime(formatDateTime());
    }, 1000);
    setIsMounted(true);
    return () => clearInterval(interval);
  }, []);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadResults({
        filename: generateFilename('zakat_calculation'),
        elementId: 'mobile-zakat-results',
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
    <div className="flex flex-col w-full pb-10 px-4">
      {/* Downloadable Content */}
      <div id="mobile-zakat-results" className="w-full bg-white rounded-3xl p-6 shadow-sm border border-[#F0F0F0] mb-6">
        {/* Summary Card */}
        <Box
          sx={{
            width: "100%",
            border: "0px solid transparent",
            borderRadius: "12.5px",
            backgroundColor: "#272727",
            padding: { xs: "16px", sm: "20px" },
            color: "#FFF",
            mb: 3,
          }}
        >
          <Typography
            sx={{
              fontWeight: "300",
              fontSize: { xs: "15px", sm: "18px" },
              lineHeight: { xs: "22px", sm: "26.43px" },
              mb: 2,
            }}
            component="div"
          >
            Your Zakat payable as at today,
            <Box sx={{ fontWeight: "600", fontSize: { xs: "15px", sm: "18px" } }}>
              {currentDateTime} <span className="font-[300]">is</span>
            </Box>
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "38px", sm: "50px" },
              fontWeight: 700,
              wordBreak: "break-word",
            }}
          >
            <span style={{ fontSize: "16px", verticalAlign: "super" }}>₦</span>
            {formatPrice(zakat).substring(1)}
          </Typography>
        </Box>

        {/* Nisab and Total Asset Cards */}
        <div className="grid grid-cols-1 gap-3 mb-6">
          <Box
            sx={{
              backgroundColor: "#FFE0DF",
              borderRadius: "12px",
              padding: "16px",
              color: "#000",
            }}
          >
            <Typography sx={{ fontWeight: 300, fontSize: "12px" }}>
              Nisab for calculator is:
            </Typography>
            <Typography sx={{ fontSize: "20px", fontWeight: 700, mt: 0.5 }}>
              <span className="text-[14px]">₦</span>
              {formatPrice(nisab).substring(1)}
            </Typography>
          </Box>

          <Box
            sx={{
              backgroundColor: "#BF0401",
              borderRadius: "12px",
              padding: "16px",
              color: "#FFF",
            }}
          >
            <Typography sx={{ fontSize: "12px" }}>
              Your total asset is:
            </Typography>
            <Typography sx={{ fontSize: "20px", fontWeight: 700, mt: 0.5 }}>
              <span className="text-[14px]">₦</span>
              {formatPrice(totalAssets).substring(1)}
            </Typography>
          </Box>
        </div>

        <Box sx={{ mb: 4 }}>
          <Typography
            sx={{
              fontWeight: "700",
              fontSize: "18px",
              lineHeight: "24px",
              color: "#000",
            }}
          >
            Your zakat calculator result have been saved!
          </Typography>
        </Box>

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          <InfoCard title="Cash">
            <ListItem label="Cash in hand" value={formatPrice(totals.cashInHand)} />
            <Divider />
            <ListItem label="Cash in bank" value={formatPrice(totals.cashInBank)} />
            <Divider />
            <ListItem
              label={
                <Typography sx={{ flexShrink: 0 }} component="span">
                  Deposit for future purpose
                  <br />
                  <span className="text-[11px]">(eg House, vehicle, Hajj)</span>
                </Typography>
              }
              value={formatPrice(totals.deposits)}
            />
            <Divider />
            <ListItem label="Loans given out" value={formatPrice(totals.loans)} />
          </InfoCard>

          <InfoCard title="Investments">
            <ListItem label="Pensions" value={formatPrice(totals.pensions)} />
            <Divider />
            <ListItem label="Shares" value={formatPrice(totals.shares)} />
            <Divider />
            <ListItem label="Mutual Funds" value={formatPrice(totals.mutualFunds)} />
            <Divider />
            <ListItem label="Other investments" value={formatPrice(totals.otherInvestments)} />
            <Divider />
            <ListItem label="Real Estate" value={formatPrice(totals.realEstate)} />
          </InfoCard>

          <InfoCard title="Other Assets">
            <ListItem label="Gold and Silver" value={formatPrice(totals.goldAndSilver)} />
            <Divider />
            <ListItem label="Trade Inventory" value={formatPrice(totals.tradeInventory)} />
            <Divider />
            <ListItem label="Others" value={formatPrice(totals.otherAssets)} />
          </InfoCard>

          <InfoCard title="Liabilities">
            <ListItem label="Borrowed money" value={formatPrice(totals.borrowedMoney)} />
            <Divider />
            <ListItem label="Goods on credit" value={formatPrice(totals.goodsBoughtOnCredit)} />
            <Divider />
            <ListItem label="Taxes Due" value={formatPrice(totals.taxesDue)} />
            <Divider />
            <ListItem label="Rent Due" value={formatPrice(totals.rentDue)} />
            <Divider />
            <ListItem
              label={
                <Typography sx={{ flexShrink: 0 }} component="span">
                  Other bills
                  <br />
                  <span className="text-[11px]">(services due immediately)</span>
                </Typography>
              }
              value={formatPrice(totals.otherBills)}
            />
          </InfoCard>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <RButton
          variant="contained"
          fullWidth
          danger
          disabled={isDownloading}
          style={{ height: "48px", borderRadius: "24px" }}
          onClick={handleDownload}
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
          variant="contained"
          fullWidth
          dark
          style={{ height: "48px", borderRadius: "24px" }}
          onClick={handleBack}
        >
          Back
        </RButton>

        {/* <button
          onClick={handleReset}
          className="bg-transparent border-none text-[14px] text-[#505050] py-2 hover:text-[#BF0401] transition-colors"
        >
          New Calculator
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

export default MobileZakatResults;
