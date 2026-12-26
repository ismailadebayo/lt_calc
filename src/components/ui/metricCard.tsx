import { Box } from "@mui/material";
import { PieChart, pieArcLabelClasses } from "@mui/x-charts/PieChart";
import React from "react";
import { PieChartSeries } from "@/types/calculator";

interface MetricCardProps {
  title: string;
  series: PieChartSeries[];
  isMobile?: boolean;
  total?: string;
}

const getDynamicFontSize = (value: string, isMobile: boolean) => {
  const length = value.length;

  if (length >= 22) return isMobile ? "8px" : "10px";
  if (length >= 18) return isMobile ? "9px" : "12px";
  if (length >= 14) return isMobile ? "10px" : "13px";
  if (length >= 10) return isMobile ? "11px" : "16px";

  return isMobile ? "13px" : "15px";
};

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  series,
  isMobile = false,
  total,
}) => {
  const chartSize = isMobile ? 180 : 200;
  const fontSize = isMobile ? "14px" : "16px";
  const cardHeight = isMobile ? "230px" : "280px";

  const hasData = series.some((s) => s.data && s.data.length > 0);

  const safeSeries = series.map((s) => ({
    ...s,
    innerRadius: isMobile ? 58 : 68,
    outerRadius: isMobile ? 82 : 92,
  }));

  return (
    <div
      className={`bg-white rounded-2xl shadow-md flex flex-col ${
        isMobile ? "p-3 pb-2" : "p-4 lg:p-5"
      }`}
      style={{ height: cardHeight }}
    >
      <div className="flex justify-between items-center mb-1">
        <h3
          className={`font-semibold text-gray-800 ${
            isMobile ? "text-xs" : "text-sm lg:text-base"
          }`}
        >
          {title}
        </h3>

        {isMobile ? (
          <button className="text-white hover:text-white transition-colors p-1">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
        ) : (
          // <button className="flex items-center gap-1 text-xs text-[#BF0401] hover:text-[#9a0301] transition-colors">
          <button className="flex items-center gap-1 text-xs text-white">
            <span>Details</span>
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}
      </div>

      <Box
        sx={{
          width: "100%",
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <PieChart
          series={safeSeries}
          width={chartSize}
          height={chartSize}
          slotProps={{
            legend: { hidden: true },
          }}
          margin={{ top: 5, bottom: 5, left: 0, right: 0 }}
          sx={{
            [`& .${pieArcLabelClasses.root}`]: {
              fontWeight: "700",
              fontSize,
            },
          }}
        />

        {total && hasData && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[56%] max-w-[120px] text-center px-1">
              <span
                className="font-bold text-[#272727] block"
                style={{
                  fontSize: getDynamicFontSize('total', isMobile),
                  lineHeight: "1.1",
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                {total}
              </span>
            </div>
          </div>
        )}
      </Box>
    </div>
  );
};

export default MetricCard;