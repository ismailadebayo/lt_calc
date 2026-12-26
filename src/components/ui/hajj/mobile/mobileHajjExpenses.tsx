"use client";
import React from "react";
import { RButton } from "../../../nav/Button";
import { Box, Typography } from "@mui/material";
import { UseFormReturn } from "react-hook-form";
import { HajjFormValues } from "@/types/calculator";
import { formatPrice } from "@/utils/formatPrice";
import { hajjPackages } from "@/config/hajj.config";

const pricingData = [
  {
    title: "Basic",
    price: `${formatPrice(hajjPackages.basic.price)}`,
    rawPrice: hajjPackages.basic.price,
    features: [
      "Three Star Hotel (4 in a room)",
      "Breakfast & Dinner Tickets",
      "B-Tent",
      "Hajj Visa",
      "Medical expenses",
      "Mini Banking Service",
      "Guided Tours/Ziyarat",
      "Seminars/ Lectures and Souvenirs",
      "Flight Cost inclusive",
    ],
    isHighlighted: false,
    color: "#FFFFFF",
    priceColor: "#272727",
  },
  {
    title: "Intermediate",
    price: `${formatPrice(hajjPackages.intermediate.price)}`,
    rawPrice: hajjPackages.intermediate.price,
    features: [
      "Three Star Hotel (3 in a room)",
      "Breakfast & Dinner Tickets",
      "A Tent",
      "Hajj Visa",
      "Medical expenses",
      "Mini Banking Service",
      "Guided Tours/Ziyarat",
      "Seminars/ Lectures and Souvenirs",
      "Flight Cost inclusive",
    ],
    isHighlighted: true,
    color: "#272727",
    priceColor: "#FFFFFF",
  },
  {
    title: "Premium",
    price: `${formatPrice(hajjPackages.premium.price)}`,
    rawPrice: hajjPackages.premium.price,
    features: [
      "Five Star Hotel (3 in a room)",
      "Breakfast & Dinner Tickets",
      "A Tent",
      "Hajj Visa",
      "Medical expenses",
      "Mini Banking Service",
      "Guided Tours/Ziyarat",
      "Seminars/ Lectures and Souvenirs",
      "Flight Cost inclusive",
    ],
    isHighlighted: false,
    color: "#BF0401",
    priceColor: "#FFFFFF",
  },
];


interface MobileHajjExpensesProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<HajjFormValues>;
}

const MobileHajjExpenses: React.FC<MobileHajjExpensesProps> = ({
  handleNext,
  handleBack,
  methods
}) => {
  const [selectedPlan, setSelectedPlan] =
    React.useState<string>(methods.getValues("package") || "Intermediate");
    
  const handleSelectPlan = (title: string, rawPrice: number) => {
    setSelectedPlan(title);
    methods.setValue("package", title);
    // Store the raw numeric value directly
    methods.setValue("cost", rawPrice.toString());
  };

  return (
    <div className="flex flex-col w-full px-4 py-4 items-center">
      <h2 className="text-xl font-semibold text-center mb-6">Select Package</h2>

      <div className="w-full space-y-6 mb-8">
        {pricingData.map((plan) => (
          <div
            key={plan.title}
            className="cursor-pointer w-full flex justify-center"
            onClick={() => handleSelectPlan(plan.title, plan.rawPrice)}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: "350px",
                border:
                  selectedPlan === plan.title
                    ? "2px solid #BF0401"
                    : "1px solid #ddd",
                borderRadius: "16px",
                backgroundColor: "#FFF",
                overflow: "hidden",
                position: "relative",
                boxShadow:
                  selectedPlan === plan.title
                    ? "0 4px 20px rgba(191, 4, 1, 0.15)"
                    : "none",
                transition: "all 0.3s ease",
              }}
            >
              <Box
                sx={{
                  backgroundColor:
                    plan.color === "#FFFFFF" ? "#F8F8F8" : plan.color,
                  color: plan.priceColor,
                  padding: "16px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "12px",
                    fontWeight: 600,
                    opacity: 0.8,
                    letterSpacing: "1px",
                  }}
                >
                  {plan.title.toUpperCase()}
                </Typography>
                <Typography sx={{ fontSize: "20px", fontWeight: 700 }}>
                  {plan.price}
                </Typography>
              </Box>
              <Box sx={{ padding: "16px", backgroundColor: "#FFF" }}>
                <Box
                  component="ul"
                  sx={{ paddingLeft: "1.2rem", listStyleType: "disc" }}
                >
                  {plan.features.slice(0, 5).map((feature, index) => (
                    <Typography
                      component="li"
                      key={index}
                      sx={{
                        marginBottom: "4px",
                        color: "#505050",
                        fontSize: "13px",
                      }}
                    >
                      {feature}
                    </Typography>
                  ))}
                  {plan.features.length > 5 && (
                    <Typography
                      sx={{
                        color: "#BF0401",
                        fontSize: "12px",
                        mt: 1,
                        fontWeight: 500,
                      }}
                    >
                      + {plan.features.length - 5} more features
                    </Typography>
                  )}
                </Box>
              </Box>
              {selectedPlan === plan.title && (
                <div className="absolute top-2 right-2">
                  <div className="bg-[#BF0401] rounded-full p-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                </div>
              )}
            </Box>
          </div>
        ))}
      </div>

      <div className="flex gap-3 w-full px-4 mb-10">
        <RButton
          onClick={handleBack}
          variant="outlined"
          danger
          style={{ flex: 1, height: "48px" }}
        >
          Back
        </RButton>
        <RButton
          onClick={handleNext}
          variant="contained"
          danger
          style={{ flex: 1, height: "48px" }}
        >
          Next
        </RButton>
      </div>
    </div>
  );
};

export default MobileHajjExpenses;
