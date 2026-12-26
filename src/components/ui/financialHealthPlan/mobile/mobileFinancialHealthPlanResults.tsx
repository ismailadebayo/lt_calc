"use client";
import React, { useState } from "react";
import { RButton } from "@/components/nav/Button";
import { formatPrice } from "@/utils/formatPrice";
import { useFinancialHealthPlanTotals, useFinancialHealthScore } from "@/hooks/useCalculators";
import InfoCard from "../../infoCard";
import ListItem from "../../listItem";
import { Divider, CircularProgress } from "@mui/material";
import { FinancialHealthFormValues } from "@/types/calculator";
import { UseFormReturn } from "react-hook-form";
import { downloadResults, generateFilename } from "@/utils/downloadResults";

interface MobileFinancialHealthPlanResultsProps {
  handleNext: () => void;
  handleBack: () => void;
  // handleReset: () => void;
  methods: UseFormReturn<FinancialHealthFormValues>;
}

const MobileFinancialHealthPlanResults: React.FC<
  MobileFinancialHealthPlanResultsProps
> = ({ handleBack,
  //  handleReset 
  }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const { income, expenses, potentialSavings } = useFinancialHealthPlanTotals();
  const { financial_health, score, doing_well, improve, stop_doing } =
    useFinancialHealthScore();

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
        elementId: 'mobile-financial-health-results',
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
      <div id="mobile-financial-health-results" className="bg-white rounded-3xl p-6 shadow-sm border border-[#F0F0F0] mb-6">
        <h2 className="text-[20px] font-bold text-[#BF0401] mb-8 text-center">
          Financial Health Summary
        </h2>

        {/* Summary Cards */}
        <div className="space-y-4 mb-8">
          <div className="p-5 rounded-2xl bg-white border border-[#F0F0F0] shadow-sm">
            <p className="text-[11px] text-[#505050] mb-1 uppercase tracking-wider">
              Monthly Income
            </p>
            <h3 className="text-[20px] font-bold text-[#272727]">
              {formatPrice(income.total)}
            </h3>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#F0F0F0] shadow-sm">
            <p className="text-[11px] text-[#505050] mb-1 uppercase tracking-wider">
              Monthly Expenses
            </p>
            <h3 className="text-[20px] font-bold text-[#BF0401]">
              {formatPrice(expenses.total)}
            </h3>
          </div>

          <div className="w-full p-5 rounded-2xl bg-[#BF0401] text-white">
            <p className="text-[11px] opacity-80 mb-1 uppercase tracking-wider">
              Potential Savings
            </p>
            <h3 className="text-[24px] font-bold">
              {formatPrice(potentialSavings)}
            </h3>
          </div>
        </div>

        {/* Health Status */}
        <div className="space-y-4 mb-8">
          <div className="p-6 rounded-2xl bg-white border border-[#F0F0F0] shadow-sm text-center">
            <p className="text-[11px] text-[#505050] mb-2 uppercase tracking-wider">
              Financial Health Status
            </p>
            <h3
              className="text-[32px] font-bold"
              style={{ color: getHealthColor() }}
            >
              {financial_health}
            </h3>
            <p className="text-[14px] text-[#505050] mt-3 mb-3">
              Score: <span className="font-bold text-[#272727] text-[20px]">{score}</span> / 12
            </p>
            <p className="text-[12px] text-[#505050] text-justify leading-relaxed">
              {getHealthDescription()}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#F9F9F9] border border-[#F0F0F0]">
            <p className="text-[11px] text-[#505050] mb-3 uppercase tracking-wider font-bold">
              Progress to Good Health
            </p>
            <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 flex items-center justify-center"
                style={{
                  width: `${(score / 12) * 100}%`,
                  backgroundColor: getHealthColor(),
                }}
              >
                {(score / 12) * 100 > 20 && (
                  <span className="text-white text-xs font-bold px-1">
                    {Math.round((score / 12) * 100)}%
                  </span>
                )}
              </div>
            </div>
            {(score / 12) * 100 <= 20 && (
              <p className="text-right text-xs mt-2 text-[#505050]">
                {Math.round((score / 12) * 100)}%
              </p>
            )}
          </div>
        </div>

        {/* Breakdowns */}
        <div className="space-y-6 mb-8">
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
              label="Total" 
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
              label="Total" 
              value={formatPrice(expenses.total)} 
              color="#BF0401"
            />
          </InfoCard>
        </div>

        {/* Advice Sections */}
        <div className="space-y-6 mb-8">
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

        <p className="text-center text-[10px] text-[#505050] mb-8 leading-normal px-2">
          Disclaimer: This calculation is an approximation based on the data
          provided. Actual results may vary based on market conditions.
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
          className="bg-transparent border-none text-[14px] text-[#505050] py-2 hover:text-[#BF0401] transition-colors"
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

export default MobileFinancialHealthPlanResults;
