import React, { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

interface InfoCardProps {
  title: string;
  iconColor?: string;
  titleColor?: string;
  children: ReactNode;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, titleColor, children }) => {
    return (
      <Box
        sx={{
          width: "100%",
          Maxwidth: 397,
          padding: "22px 30px",
          backgroundColor: "#FFFFFF",
          border: "0px solid #E0E0E0",
          borderRadius: "12.5px",
          // marginBottom: '30px',
        }}
      >
        <Typography
          sx={{
            fontSize: "24px",
            lineHeight: "25px",
            fontWeight: "500",
            color: titleColor || "#D32F2F",
            marginBottom: "16px",
          }}
        >
          {title}
        </Typography>
        {children}
      </Box>
    );
};

export default InfoCard;
