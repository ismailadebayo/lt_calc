"use client";
import React, { useState, useMemo } from "react";
import Footer from "@/components/nav/Footer";
import Navbar from "../nav/Header";
import useWindowSize from "@/hooks/useWindowSize";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalculateIcon from "@mui/icons-material/Calculate";
import EventIcon from "@mui/icons-material/Event";

interface PageLayoutProps {
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const { width } = useWindowSize();
  const router = useRouter();
  const theme = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useMemo(() => width > 0 && width < 640, [width]);
  const isNavMobile = useMemo(
    () => width > 0 && width < 768,
    [width]
  );

  const toggleDrawer = (open: boolean) => () => setDrawerOpen(open);

  const DrawerList = (
    <Box
      sx={{
        width: 260,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        backgroundColor: "#FFFFFF",
      }}
      role="presentation"
      onClick={toggleDrawer(false)}
    >
      <div className="flex items-center px-4 py-6">
        <Image
          width={150}
          height={35}
          src="/assets/images/logo2x 1.png"
          alt="Lotus Capital"
        />
      </div>

      <List>
        {[
          {
            text: "Dashboard",
            icon: <DashboardIcon />,
            disabled: false,
            action: () => router.push("/"),
          },
          {
            text: "Calculators",
            icon: <CalculateIcon />,
            disabled: false,
            subItems: [
              { text: "Zakat Calculator", action: () => router.push("/calculators/zakat") },
              { text: "Financial Health Plan", action: () => router.push("/calculators/financial-health-plan") },
              { text: "Net Worth Calculator", action: () => router.push("/calculators/net-worth") },
              { text: "Hajj Calculator", action: () => router.push("/calculators/hajj") },
            ]
          },
        ].map(({ text, icon, disabled, action, subItems }) => (
          <div key={text}>
            <ListItem
              disablePadding
            >
              <ListItemButton
                disabled={disabled}
                onClick={action || undefined}
                sx={{
                  color: disabled ? "#BF0401" : "#000",
                  opacity: disabled ? 0.5 : 1,
                  "&:hover": {
                    backgroundColor: "#FFE4E3",
                    color: "#BF0401",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "#BF0401" }}>{icon}</ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
            {subItems && (
              <List sx={{ pl: 4 }}>
                {subItems.map((item) => (
                  <ListItem key={item.text} disablePadding>
                    <ListItemButton
                      onClick={item.action}
                      sx={{
                        color: "#505050",
                        fontSize: "14px",
                        "&:hover": {
                          backgroundColor: "#FFE4E3",
                          color: "#BF0401",
                        },
                      }}
                    >
                      <ListItemText primary={item.text} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            )}
          </div>
        ))}
      </List>
    </Box>
  );

  return (
    <div className="min-h-screen w-full bg-[#F0F0F0] flex flex-col">
      <Navbar
        isMobile={isNavMobile}
        onMenuClick={toggleDrawer(true)}
      />

      <Drawer
        open={drawerOpen}
        onClose={toggleDrawer(false)}
      >
        {DrawerList}
      </Drawer>
      <div className="flex-1 w-full max-w-8xl px-4 sm:px-6 lg:px-8 mx-auto">
        {children}
      </div>
      <Footer />
    </div>
  ); 
};

export default PageLayout;
