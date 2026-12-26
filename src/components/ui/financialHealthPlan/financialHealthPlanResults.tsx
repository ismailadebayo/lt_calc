"use client";
import React, { useState } from "react";
import { RButton } from "../../nav/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useFinancialHealthScore, useFinancialHealthPlanTotals } from "@/hooks/useCalculators";
import InfoCard from "../infoCard";
import ListItem from "../listItem";
import { FinancialHealthFormValues } from "@/types/calculator";
import { UseFormReturn } from "react-hook-form";
import { formatPrice } from "@/utils/formatPrice";
import { Divider, CircularProgress } from "@mui/material";
import { downloadResults, generateFilename } from "@/utils/downloadResults";

interface FinancialHealthPlanResultsProps {
  handleNext: () => void;
  handleBack: () => void;
  // handleReset: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const FinancialHealthPlanResults: React.FC<FinancialHealthPlanResultsProps> = ({
  handleBack,
  // handleReset,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const { financial_health, score, doing_well, improve, stop_doing } =
    useFinancialHealthScore();
  const { income, expenses, potentialSavings } = useFinancialHealthPlanTotals();

  const getHealthColor = () => {
    if (financial_health === "Good") return "#044c41";
    if (financial_health === "Fair") return "#EAB308";
    return "#BF0401";
  };

  const getHealthDescription = () => {
    if (financial_health === "Good") {
      return "Excellent financial standing! You're managing your finances well with good savings habits, controlled debt, and investment participation.";
    } else if (financial_health === "Fair") {
      return "Your finances are stable, but there's room for improvement. Focus on building better savings habits or reducing debt to achieve a 'Good' rating.";
    } else {
      return "Your financial health needs attention. Consider reviewing your spending, increasing savings, and reducing debt obligations.";
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadResults({
        filename: generateFilename('financial_health_report'),
        elementId: 'financial-health-results',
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
    <div className="flex flex-col w-full max-w-[1200px] py-[40px] items-center justify-center px-4">
      <div id="financial-health-results" className="w-full bg-white rounded-[40px] p-8 lg:p-12 shadow-sm border border-[#F0F0F0]">
        <h2 className="text-[32px] font-bold text-[#272727] mb-10 text-center">
          Your Financial Health Summary
        </h2>

        {/* Financial Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-3xl bg-white border border-[#F0F0F0] shadow-sm text-center">
            <p className="text-[12px] text-[#505050] mb-2 uppercase tracking-wider">
              Monthly Income
            </p>
            <h3 className="text-[28px] font-bold text-[#272727]">
              {formatPrice(income.total)}
            </h3>
          </div>
          
          <div className="p-6 rounded-3xl bg-white border border-[#F0F0F0] shadow-sm text-center">
            <p className="text-[12px] text-[#505050] mb-2 uppercase tracking-wider">
              Monthly Expenses
            </p>
            <h3 className="text-[28px] font-bold text-[#BF0401]">
              {formatPrice(expenses.total)}
            </h3>
          </div>
          
          <div className="p-6 rounded-3xl bg-[#BF0401] shadow-sm text-center">
            <p className="text-[12px] text-white opacity-80 mb-2 uppercase tracking-wider">
              Potential Savings
            </p>
            <h3 className="text-[28px] font-bold text-white">
              {formatPrice(potentialSavings)}
            </h3>
          </div>
        </div>

        {/* Health Status */}
        <div className="flex flex-col md:flex-row gap-8 mb-12 items-center justify-center">
          <div className="p-8 rounded-3xl bg-white border border-[#F0F0F0] shadow-sm text-center w-full md:w-1/2">
            <p className="text-[14px] text-[#505050] mb-2 uppercase tracking-wider">
              Financial Health Status
            </p>
            <h3
              className="text-[40px] font-bold"
              style={{ color: getHealthColor() }}
            >
              {financial_health}
            </h3>
            <p className="text-[18px] text-[#505050] mt-4 mb-4">
              Score: <span className="font-bold text-[#272727] text-[28px]">{score}</span> / 12
            </p>
            <p className="text-[14px] text-[#505050] text-justify leading-relaxed">
              {getHealthDescription()}
            </p>
          </div>

          <div className="w-full md:w-1/2 overflow-hidden rounded-3xl bg-[#F9F9F9] p-8 border border-[#F0F0F0]">
            <p className="text-[14px] text-[#505050] mb-4 uppercase tracking-wider font-bold">
              Progress to Good Health
            </p>
            <div className="w-full h-6 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 flex items-center justify-center"
                style={{
                  width: `${(score / 12) * 100}%`,
                  backgroundColor: getHealthColor(),
                }}
              >
                {(score / 12) * 100 > 20 && (
                  <span className="text-white text-xs font-bold px-2">
                    {Math.round((score / 12) * 100)}%
                  </span>
                )}
              </div>
            </div>
            {(score / 12) * 100 <= 20 && (
              <p className="text-right text-sm mt-2 text-[#505050]">
                {Math.round((score / 12) * 100)}%
              </p>
            )}
          </div>
        </div>

        {/* Income & Expense Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <InfoCard title="Income Breakdown">
            <ListItem label="Wages/Salary" value={formatPrice(income.wages)} />
            <Divider />
            <ListItem label="Fixed Return" value={formatPrice(income.fixedReturn)} />
            <Divider />
            <ListItem label="Investments" value={formatPrice(income.investmentIncome)} />
            <Divider />
            <ListItem label="Other" value={formatPrice(income.otherIncome)} />
            <Divider />
            <ListItem 
              label="Total Income" 
              value={formatPrice(income.total)} 
              color="#044c41"
            />
          </InfoCard>

          <InfoCard title="Expense Breakdown">
            <ListItem label="Housing" value={formatPrice(expenses.housing)} />
            <Divider />
            <ListItem label="Utilities" value={formatPrice(expenses.utilities)} />
            <Divider />
            <ListItem label="Food" value={formatPrice(expenses.food)} />
            <Divider />
            <ListItem label="Family" value={formatPrice(expenses.family)} />
            <Divider />
            <ListItem label="Health" value={formatPrice(expenses.health)} />
            <Divider />
            <ListItem label="Transport" value={formatPrice(expenses.transport)} />
            <Divider />
            <ListItem label="Debts" value={formatPrice(expenses.debts)} />
            <Divider />
            <ListItem label="Fun" value={formatPrice(expenses.fun)} />
            <Divider />
            <ListItem label="Others" value={formatPrice(expenses.others)} />
            <Divider />
            <ListItem 
              label="Total Expenses" 
              value={formatPrice(expenses.total)} 
              color="#BF0401"
            />
          </InfoCard>
        </div>

        {/* Advice Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <InfoCard title="What You're Doing Well" iconColor="#044c41">
            {doing_well.length > 0 ? (
              doing_well.map((item, i) => (
                <ListItem key={i} label={item} value="✓" color="#044c41" />
              ))
            ) : (
              <p className="text-sm text-[#505050] italic">
                Keep working on your financial habits.
              </p>
            )}
          </InfoCard>

          <InfoCard title="What to Improve" iconColor="#EAB308">
            {improve.length > 0 ? (
              improve.map((item, i) => (
                <ListItem key={i} label={item} value="↑" color="#EAB308" />
              ))
            ) : (
              <p className="text-sm text-[#505050] italic">
                You&apos;re on the right track!
              </p>
            )}
          </InfoCard>

          <InfoCard title="What to Stop Doing" iconColor="#BF0401">
            {stop_doing.length > 0 ? (
              stop_doing.map((item, i) => (
                <ListItem key={i} label={item} value="✕" color="#BF0401" />
              ))
            ) : (
              <p className="text-sm text-[#505050] italic">Great discipline!</p>
            )}
          </InfoCard>
        </div>

        <Box sx={{ mb: 6 }}>
          <Typography
            sx={{
              fontWeight: 300,
              fontSize: "12px",
              color: "#505050",
              textAlign: "center",
              lineHeight: "1.6",
            }}
          >
            Disclaimer: This calculation is an approximation based on the data
            provided. Actual results may vary based on market conditions and
            other factors. Consult with a financial advisor for personalized
            advice.
          </Typography>
        </Box>
      </div>

      {/* Action Buttons - Outside downloadable area */}
      <div className="flex justify-center flex-wrap gap-4 mt-6">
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
          className="bg-transparent border-none text-[20px] text-[#BF0401] py-3 hover:text-[#8B0301] transition-colors font-semibold"
        >
          Start Investing →
        </a>
      </div>
    </div>
  );
};

export default FinancialHealthPlanResults;
