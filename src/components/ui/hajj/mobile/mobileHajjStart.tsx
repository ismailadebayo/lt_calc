import React, { useEffect } from "react";
import { RButton } from "../../../nav/Button";
import { Calendar } from "primereact/calendar";
import { Controller, UseFormReturn } from "react-hook-form";

interface MobileHajjStartProps {
  handleNext: () => void;
  handleBack: () => void;
  methods: UseFormReturn<any>;
}

const MobileHajjStart: React.FC<MobileHajjStartProps> = ({
  handleNext,
  handleBack,
  methods,
}) => {
  const { control, formState: { errors } } = methods;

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
            <Controller
              name="startDate"
              control={control}
              rules={{ required: "Please select a start date" }}
              render={({ field }) => (
                <Calendar
                  value={field.value}
                  onChange={(e) => field.onChange(e.value)}
                  inline
                  className="w-full border-none"
                  style={{ width: "100%" }}
                />
              )}
            />
          </div>
          {errors.startDate && (
            <span className="text-red-500 text-sm mt-2 p-2 block text-center">
              {errors.startDate.message as string}
            </span>
          )}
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

export default MobileHajjStart;
