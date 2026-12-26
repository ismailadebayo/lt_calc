import React, { useEffect } from "react";
import { RButton } from '../../nav/Button';
import { Calendar } from 'primereact/calendar';
import { Controller, UseFormReturn } from "react-hook-form";

interface HajjStartProps {
    handleNext: () => void;
    handleBack: () => void;
    methods: UseFormReturn<any>;
}

const HajjStart: React.FC<HajjStartProps> = ({
    handleNext,
    handleBack,
    methods
}) => {
    const { control, formState: { errors } } = methods;

    useEffect(() => {
        const buttons = document.querySelectorAll('.p-datepicker-header > button.p-datepicker-prev');
    
        buttons.forEach((button) => {
          const img = document.createElement('img');
          img.src = '/assets/images/arrowLeft.png';
          img.alt = 'Previous';
          button.innerHTML = '';
          button.appendChild(img);
        });
      }, []);

    return (
        <div className="flex flex-row w-full px-[36px] py-[20px] items-center justify-center">
            <div className="w-[446px]">
                <div className="pb-6 w-full flex flex-col items-center">
                    <h2 className="text-[24px] w-[340px] font-[500] pb-4 text-[#000] leading-[25px] text-center">When will you like to start your investment plan?</h2>
                    <div className="flex w-[472.89px] flex-col items-center justify-center py-10">
                        <div className="card w-full flex justify-content-center">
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
                                    />
                                )}
                            />
                        </div>
                        {errors.startDate && (
                            <span className="text-red-500 text-sm mt-2">
                                {errors.startDate.message as string}
                            </span>
                        )}
                    </div>
                    <div className="mr-5 w-[270px] flex justify-between">
                        <RButton onClick={handleBack} variant="outlined" mdWidth>Back</RButton>
                        <RButton onClick={handleNext} variant="contained" mdWidth>Start</RButton>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default HajjStart;
