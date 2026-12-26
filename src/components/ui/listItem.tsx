import React from 'react';
import { Box, Typography } from '@mui/material';

interface ListItemProps {
  label: string | React.ReactNode;
  value: string | number;
  color?: string;
}

const ListItem: React.FC<ListItemProps> = ({ label, value, color }) => {
    return (
        <Box 
            sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: '11px 0px'
            }}
        >
            <Typography component='p' sx={{ fontSize: '16px', color: color || '#272727', fontWeight: '300' }}>
                {label}
            </Typography>
            <Typography component='p' sx={{ fontSize: '16px', fontWeight: '300', color: color || '#272727' }}>
                {value}
            </Typography>
        </Box>
    );
};

export default ListItem;
