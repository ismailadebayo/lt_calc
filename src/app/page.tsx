"use client";
import ActionCard from "@/components/ui/cards";
import NetWorthCard from "@/components/ui/NetWorth";
import {
  useTheme,
} from "@mui/material";
import { useRouter } from "next/navigation";
import useWindowSize from "@/hooks/useWindowSize";
import { formatPrice } from "@/utils/formatPrice";
import { useTotals, useNetWorthDetailedTotals } from "@/hooks/useCalculators";
import { useEffect, useMemo, useState } from "react";
import MetricCard from "@/components/ui/metricCard";
import PageLayout from "@/components/layout/PageLayout";

const DashboardPage = () => {
  const router = useRouter();
  const { width } = useWindowSize();
  const isMobile = useMemo(() => width > 0 && width < 640, [width]);
  
  const { totalAssets, totalLiabilities, netWorth } = useTotals();
  const detailed = useNetWorthDetailedTotals();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const assetSeries = useMemo(
    () => [
      {
        innerRadius: 60,
        outerRadius: 90,
        id: "assets-series",
        data: [
          {
            id: "investments",
            value:
              detailed.investments.shares +
              detailed.investments.pensions +
              detailed.investments.mutualFunds +
              detailed.investments.otherInvestments +
              detailed.investments.realEstate,
            color: "#BF0401",
            label: "Investments",
          },
          {
            id: "cash",
            value:
              detailed.cash.cashInHand +
              detailed.cash.cashInBank +
              detailed.cash.deposits +
              detailed.cash.loans,
            color: "#505050",
            label: "Cash",
          },
          {
            id: "other",
            value:
              detailed.assets.jewelry +
              detailed.assets.tradeInventory +
              detailed.assets.otherAssets +
              detailed.assets.vehicles +
              detailed.assets.furnishings,
            color: "#1C1C1C",
            label: "Other",
          },
        ].filter((d) => d.value > 0),
      },
    ],
    [detailed]
  );

  const liabilitySeries = useMemo(
    () => [
      {
        innerRadius: 60,
        outerRadius: 90,
        id: "liabilities-series",
        data: [
          {
            id: "debts",
            value:
              detailed.liabilities.borrowedMoney +
              detailed.liabilities.goodsBoughtOnCredit +
              detailed.liabilities.taxesDue +
              detailed.liabilities.rentDue +
              detailed.liabilities.mortgage,
            color: "#BF0401",
            label: "Debts & Mortgage",
          },
          {
            id: "other-bills",
            value: detailed.liabilities.otherBills,
            color: "#1C1C1C",
            label: "Other Bills",
          },
        ].filter((d) => d.value > 0),
      },
    ],
    [detailed]
  );

  if (!isMounted) return null;


  return (

    <PageLayout>
      <div className="w-full">
        <main className="w-full py-4">

          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Welcome to your Personal Finance Dashboard
            </h1>
            <p className="text-sm md:text-base text-gray-600">
              Track your finances, plan smarter, and make informed money decisions—all in one place
            </p>
          </div>
          <div className="w-full mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7">
                <NetWorthCard
                  amount={formatPrice(netWorth)}
                  isMobile={isMobile}
                />
              </div> 
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <MetricCard
                  title="Assets"
                  series={assetSeries}
                  isMobile={isMobile}
                  total={formatPrice(totalAssets)}
                />
                <MetricCard
                  title="Liabilities"
                  series={liabilitySeries}
                  isMobile={isMobile}
                  total={formatPrice(totalLiabilities)}
                />
              </div>
            </div>
          </div>
 
          <div className="w-full">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
              Actions
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
              <ActionCard
                icon="/assets/images/zakatIcon.png"
                title="Zakat"
                afterBreak="Calculator"
                description="Calculate Your Zakat Obligations."
                to="/calculators/zakat"
                isMobile={isMobile}
              />
              <ActionCard
                icon="/assets/images/calculators.png"
                title="Financial "
                afterBreak="Health Planner"
                description="Track Your Income and Spending."
                to="/calculators/financial-health-plan"
                isMobile={isMobile}
              />
              <ActionCard
                icon="/assets/images/hajj.png"
                title="Hajj"
                afterBreak="Calculator"
                description="Number of monthly contributions to make your next Hajj."
                to="/calculators/hajj"
                isMobile={isMobile}
              />
              <ActionCard
                icon="/assets/images/calNetWorth.png"
                title="Networth"
                afterBreak="Calculator"
                description="Get a clear view of your assets, liabilities, and overall financial health."
                to="/calculators/net-worth"
                isMobile={isMobile}
              />
            </div>
          </div>
        </main>
      </div> 
    </PageLayout>
  );
};

export default DashboardPage;
