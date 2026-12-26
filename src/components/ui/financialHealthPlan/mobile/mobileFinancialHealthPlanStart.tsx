"use client";
import React, { useState, useEffect } from "react";
import { RButton } from "../../../nav/Button";
import { Calendar } from "primereact/calendar";
import { Nullable } from "primereact/ts-helpers";

interface MobileFinancialHealthPlanStartProps {
  handleNext: () => void;
  handleBack: () => void;
}

const MobileFinancialHealthPlanStart: React.FC<
  MobileFinancialHealthPlanStartProps
> = ({ handleNext, handleBack }) => {
  const [dates, setDates] = useState<Nullable<(Date | null)[]>>(null);

  useEffect(() => {
    const buttons = document.querySelectorAll(
      ".p-datepicker-header > button.p-datepicker-prev"
    );
    buttons.forEach((button) => {
      const img = document.createElement("img");
      img.src = "/assets/images/arrowLeft.png";
      img.alt = "Previous";
      button.innerHTML = "";
      button.appendChild(img);
    });
  }, []);

  return (
    <div className="flex flex-col w-full px-6 py-4 items-center">
      <div className="w-full max-w-sm flex flex-col items-center">
        <h2 className="text-xl font-semibold text-center mb-6 leading-tight">
          When will you like to start your investment plan?
        </h2>

        <div className="w-full mb-8 overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="card w-full flex justify-center p-2">
            <Calendar
              value={dates}
              onChange={(e) => setDates(e.value)}
              selectionMode="range"
              readOnlyInput
              inline
              hideOnRangeSelection
              className="w-full border-none"
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div className="flex gap-3 w-full">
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
    </div>
  );
};

export default MobileFinancialHealthPlanStart;
