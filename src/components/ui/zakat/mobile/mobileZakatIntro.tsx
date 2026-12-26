"use client";

import React from "react";
import Image from 'next/image';
import { RButton } from '../../../nav/Button';
import { UseFormReturn } from "react-hook-form";
import InfoOutlined from '@mui/icons-material/InfoOutlined'
import Typography from '@mui/material/Typography';
import { Dialog } from "@mui/material";
import { styled } from "@mui/material/styles";
import { TransitionProps } from '@mui/material/transitions';
import Slide from "@mui/material/Slide";
import { formatPrice } from "@/utils/formatPrice";
import { nisabConfig } from "@/config/nisab.config";
import { Box } from "@mui/system";

const StyledInfo = styled(InfoOutlined)(({ theme }) => ({
    width: 20,
    height: 20,
    marginLeft: theme.spacing(0.75),
    cursor: 'pointer',
    color: '#A0A3BD',
    '&:hover': {
        color: "#505050",
    },
}));

interface MobileZakatIntroProps {
    open: boolean;
    handleOpen: () => void;
    handleClose: () => void;
    handleNext: () => void;
    methods: UseFormReturn;
}

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement<unknown>;
    },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const MobileZakatIntro: React.FC<MobileZakatIntroProps> = ({
    open,
    handleOpen,
    handleClose,
    handleNext,
}) => {
    const nisab = nisabConfig.value;
    const nisabDate = nisabConfig.date;
    const nisabSource = nisabConfig.source;


    return (
        <div className="flex flex-col w-full max-w-md mx-auto px-6 items-center justify-center text-center">
            {/* Zakat Image */}
            <div className="mb-6">
                <Image
                    width={200}
                    height={200}
                    src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2Fdeb3deadb2db4ad8bd5159328740302f?format=webp&width=800&height=1200"
                    alt="ZAKAT"
                    className="w-full h-full object-contain border-0 rounded-xl"
                    priority
                />
            </div>

            {/* Main Content */}
            <div className="w-full space-y-6">
                {/* Title and Description */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-[#BF0401]">
                        Compute your Zakat!
                    </h2>
                    <p className="text-sm leading-relaxed text-[#505050] px-2">
                        Please input the financial value of your assets in your possession over 1 lunar year, along with your liabilities to compute your zakat.
                    </p>
                </div>

                {/* Get Started Button */}
                <div className="pt-2">
                    <RButton
                        onClick={handleNext}
                        fullWidth
                        dark
                        style={{
                            height: '48px',
                            fontSize: '16px',
                            fontWeight: 500
                        }}
                    >
                        Get Started
                    </RButton>
                </div>

                {/* Nisab Section */}
                <div className="pt-8 space-y-3">
                    {/* Nisab Label with Info Icon */}
                    <div className="flex items-center justify-center">
                        <span className="text-xl font-bold text-[#505050]">Nisab</span>
                        <StyledInfo onClick={handleOpen} />
                    </div>

                    {/* Nisab Value */}
                    <div className="flex flex-col items-center space-y-1">
                        <h3 className="text-base font-normal text-[#A0A3BD]">
                            {formatPrice(nisab)}
                        </h3>
                        <p className="text-xs text-[#A0A3BD]">
                            (As at {nisabDate})
                        </p>
                    </div>
                </div>
            </div>

            {/* Nisab Info Dialog */}
            <Dialog
                open={open}
                TransitionComponent={Transition}
                keepMounted
                onClose={handleClose}
                fullWidth
                maxWidth="sm"
                sx={{
                    backdropFilter: "blur(2px)",
                    "& .MuiDialog-paper": {
                        width: "calc(100vw - 32px)",
                        maxWidth: "500px",
                        margin: "16px",
                        borderRadius: "24px 24px 0 0",
                        position: "fixed",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        marginLeft: "auto",
                        marginRight: "auto",
                    },
                }}
            >
                <Box className="relative p-6">
                    {/* Close Button */}
                    <button
                        onClick={handleClose}
                        className="absolute right-4 top-4 p-1 rounded-full hover:bg-gray-100 transition-colors"
                        aria-label="Close"
                    >
                        <Image
                            width={24}
                            height={24}
                            onClick={handleClose}
                            src="/assets/images/exit.png"
                            alt="Close"
                            className="w-6 h-6"
                        />
                    </button>

                    {/* Dialog Content */}
                    <div className="space-y-4 pt-8">
                        <Typography
                            variant="h6"
                            component="h2"
                            sx={{
                                fontSize: '20px',
                                fontWeight: 700,
                                lineHeight: 1.4,
                                color: '#000'
                            }}
                        >
                            Nisab
                        </Typography>

                        <Typography
                            sx={{
                                fontWeight: 400,
                                fontSize: '15px',
                                lineHeight: 1.6,
                                color: '#505050'
                            }}
                        >
                            Nisab is the minimum amount of wealth that you must have in your possession for a lunar year before you are obligated to pay Zakat.
                            <br /><br />
                            The Nisab was set by the Prophet Muhammad (peace be upon him) at a rate equivalent to 87.48 grams of gold or 612.36 grams of silver. The monetary equivalent varies yearly. As at {nisabDate}, it was <strong>{formatPrice(nisab)}</strong> as reported by {nisabSource}.
                            <br /><br />
                            Please check the Nisab with your local Islamic organizations or authorities before calculating and paying.
                        </Typography>

                        <div className="pt-4">
                            <RButton
                                onClick={handleClose}
                                variant="contained"
                                dark
                                fullWidth
                                style={{
                                    height: '48px',
                                    fontSize: '16px'
                                }}
                            >
                                Close
                            </RButton>
                        </div>
                    </div>
                </Box>
            </Dialog>
        </div>
    );
};

export default MobileZakatIntro;