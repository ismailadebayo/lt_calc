import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RButton } from "../../nav/Button";
import { UseFormReturn } from "react-hook-form";
import { Divider, Box, Typography, CircularProgress } from "@mui/material";
import InfoCard from "../infoCard";
import ListItem from "../listItem";
import { formatDateTime } from "@/utils/dateUtil";
import { formatPrice } from "@/utils/formatPrice";
import { useZakatDetailedTotals, useZakatTotals } from "@/hooks/useCalculators";
import { nisabConfig } from "@/config/nisab.config";
import { downloadResults, generateFilename } from "@/utils/downloadResults";

interface ZakatResultsProps {
  handleNext: () => void;
  handleBack: () => void;
  // handleReset: () => void;
  methods: UseFormReturn;
}

const nisab = nisabConfig.value || 11810080;

const ZakatResults: React.FC<ZakatResultsProps> = ({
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
        elementId: 'zakat-results',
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

  // Dynamic font size based on number length
  const getZakatFontSize = () => {
    const formatted = formatPrice(zakat).substring(1);
    const length = formatted.length;
    if (length > 15) return "40px";
    if (length > 12) return "50px";
    return "65px";
  };

  const getNisabFontSize = () => {
    const formatted = formatPrice(nisab).substring(1);
    const length = formatted.length;
    if (length > 12) return "18px";
    if (length > 10) return "20px";
    return "25px";
  };

  const getAssetFontSize = () => {
    const formatted = formatPrice(totalAssets).substring(1);
    const length = formatted.length;
    if (length > 12) return "18px";
    if (length > 10) return "20px";
    return "25px";
  };

  if (!isMounted) return null;

  return (
    <div className="flex flex-col w-full max-w-[1200px] px-4 py-10 items-center justify-center">
      {/* Downloadable Content */}
      <div id="zakat-results" className="w-full bg-white rounded-[40px] p-12 shadow-sm border border-[#F0F0F0]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Summary */}
          <div>
            <Box
              sx={{
                width: "100%",
                border: "0px solid transparent",
                borderRadius: "12.5px",
                backgroundColor: "#272727",
                padding: "25px",
                color: "#FFF",
                mb: 3,
              }}
            >
              <Box sx={{ marginBottom: "15px" }}>
                <Image
                  width={155}
                  height={150}
                  src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2Fcd2d42338dd04377a2426b1c36c68f42?format=webp&width=800&height=1200"
                  alt="ZAKAT"
                  className="w-[155px] h-[150px]"
                  color="#000"
                />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontWeight: "300",
                    fontSize: "22.26px",
                    lineHeight: "26.43px",
                  }}
                  component="div"
                >
                  Your Zakat payable as at today,
                  <Box sx={{ fontWeight: "600" }}>
                    {currentDateTime} <span className="font-[300]">is</span>
                  </Box>
                </Typography>
                <Typography
                  sx={{
                    fontSize: getZakatFontSize(),
                    fontWeight: "700",
                    whiteSpace: "normal",
                    overflowWrap: "break-word",
                    wordBreak: "break-word",
                    wordWrap: "break-word",
                    hyphens: "auto",
                    lineHeight: 1.1,
                  }}
                >
                  <span style={{ fontSize: getZakatFontSize() === "65px" ? "32px" : getZakatFontSize() === "50px" ? "24px" : "20px" }}>₦</span>
                  {formatPrice(zakat).substring(1)}
                </Typography>
              </Box>
            </Box>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <Box
                sx={{
                  backgroundColor: "#FFE0DF",
                  border: "0px solid transparent",
                  borderRadius: "12.09px",
                  padding: "20px",
                  color: "#000",
                }}
              >
                <Typography sx={{ fontWeight: "300", fontSize: "11.22px" }}>
                  Nisab for calculator is:
                </Typography>
                <Typography sx={{ fontSize: getNisabFontSize(), fontWeight: "700", wordBreak: "break-word" }}>
                  <span style={{ fontSize: getNisabFontSize() === "25px" ? "19.25px" : getNisabFontSize() === "20px" ? "15px" : "14px" }}>₦</span>
                  {formatPrice(nisab).substring(1)}
                </Typography>
              </Box>
              
              <Box
                sx={{
                  backgroundColor: "#BF0401",
                  border: "0px solid transparent",
                  borderRadius: "12.09px",
                  padding: "20px",
                  color: "#FFF",
                }}
              >
                <Typography sx={{ fontWeight: "300", fontSize: "11.22px" }}>
                  Your total asset is:
                </Typography>
                <Typography sx={{ fontSize: getAssetFontSize(), fontWeight: "700", wordBreak: "break-word" }}>
                  <span style={{ fontSize: getAssetFontSize() === "25px" ? "19.25px" : getAssetFontSize() === "20px" ? "15px" : "14px" }}>₦</span>
                  {formatPrice(totalAssets).substring(1)}
                </Typography>
              </Box>
            </div>

            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{
                  fontWeight: "700",
                  fontSize: "26.67px",
                  lineHeight: "25.52px",
                  color: "#000",
                }}
              >
                Your zakat calculator result have been saved!
              </Typography>
            </Box>
          </div>

          {/* Right Column - Breakdown */}
          <div>
            <InfoCard title="Cash">
              <ListItem label="Cash in hand" value={formatPrice(totals.cashInHand)} />
              <Divider />
              <ListItem label="Cash in bank" value={formatPrice(totals.cashInBank)} />
              <Divider />
              <ListItem
                label={
                  <Typography sx={{ flexShrink: 0 }} component="span">
                    Deposit for some future purpose
                    <br />
                    <span className="text-[12px]">(eg House, vehicle, Hajj etc)</span>
                  </Typography>
                }
                value={formatPrice(totals.deposits)}
              />
              <Divider />
              <ListItem label="Amounts given out as loans" value={formatPrice(totals.loans)} />
            </InfoCard>
            
            <Divider sx={{ margin: "15px 0px", backgroundColor: "#C2C2C2", borderBottomWidth: "0.1px" }} />
            
            <InfoCard title="Investments">
              <ListItem label="Pensions" value={formatPrice(totals.pensions)} />
              <Divider />
              <ListItem label="Total value of Shares" value={formatPrice(totals.shares)} />
              <Divider />
              <ListItem label="Mutual Funds" value={formatPrice(totals.mutualFunds)} />
              <Divider />
              <ListItem label="Other cash investments/savings plans" value={formatPrice(totals.otherInvestments)} />
              <Divider />
              <ListItem label="Real Estate Properties for rent/sale" value={formatPrice(totals.realEstate)} />
            </InfoCard>
            
            <Divider sx={{ margin: "15px 0px", backgroundColor: "#C2C2C2", borderBottomWidth: "0.1px" }} />
            
            <InfoCard title="Other Assets">
              <ListItem label="Gold and Silver" value={formatPrice(totals.goldAndSilver)} />
              <Divider />
              <ListItem label="Trade Inventory" value={formatPrice(totals.tradeInventory)} />
              <Divider />
              <ListItem label="Others" value={formatPrice(totals.otherAssets)} />
            </InfoCard>
            
            <Divider sx={{ margin: "15px 0px", backgroundColor: "#C2C2C2", borderBottomWidth: "0.1px" }} />
            
            <InfoCard title="Liabilities">
              <ListItem label="Borrowed money" value={formatPrice(totals.borrowedMoney)} />
              <Divider />
              <ListItem label="Goods bought on credit" value={formatPrice(totals.goodsBoughtOnCredit)} />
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
                    <span className="text-[12px]">for services rendered due immediately</span>
                  </Typography>
                }
                value={formatPrice(totals.otherBills)}
              />
            </InfoCard>
          </div>
        </div>
      </div>

      {/* Action Buttons - Outside downloadable area */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 4, flexWrap: "wrap" }}>
        <RButton variant="outlined" fullWidth danger onClick={handleBack}>
          Back
        </RButton>
        <RButton fullWidth danger disabled={isDownloading} onClick={handleDownload}>
          {isDownloading ? (
            <>
              <CircularProgress size={18} color="inherit" sx={{ mr: 1 }} />
              Downloading...
            </>
          ) : (
            'Download Report'
          )}
        </RButton>
        {/* <RButton fullWidth dark onClick={handleReset}>
          New calculator
        </RButton> */}
        <a
          href="https://lotuscapitallimited.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[20px] text-[#BF0401] text-center mt-2 hover:text-[#8B0301] transition-colors font-semibold block"
        >
          Start Investing →
        </a>
      </Box>
    </div>
  );
};

export default ZakatResults;
