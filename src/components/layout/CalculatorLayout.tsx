"use client";
import { useRef, useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import { StepIconProps } from "@mui/material/StepIcon";
import Image from "next/image";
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
import { useRouter, usePathname } from "next/navigation";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalculateIcon from "@mui/icons-material/Calculate";
import EventIcon from "@mui/icons-material/Event";
import MenuIcon from "@mui/icons-material/Menu";
import useWindowSize from "@/hooks/useWindowSize";
import PageLayout from "./PageLayout";

const QontoConnector = styled(StepConnector)(({}) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: "calc(-50% + 16px)",
    right: "calc(50% + 16px)",
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: "#BF0401",
    borderRadius: 1,
  },
}));

const QontoStepIconRoot = styled("div")<{ ownerState: { active?: boolean } }>(
  ({}) => ({
    color: "#eaeaf0",
    display: "flex",
    height: 22,
    width: "fit-content",
    alignItems: "center",
    gap: "8px",
  })
);

function QontoStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;
  return (
    <QontoStepIconRoot
      ownerState={{ active }}
      className={className}
    >
      <div
        style={{
          backgroundImage: `url('/assets/images/bgIcon.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="w-[35px] h-[35px] flex items-center justify-center"
      >
        <Image
          width={21.3}
          height={21.3}
          src={
            completed || active
              ? "/assets/images/activeStep.png"
              : "/assets/images/inactiveStep.png"
          }
          alt="Step"
          className="w-[21.3px] h-[21.3px]"
        />
      </div>
    </QontoStepIconRoot>
  );
}

interface CalculatorLayoutProps {
  title: string;
  steps: string[];
  activeStepIndex: number;
  handleBack: () => void;
  children: React.ReactNode;
  showStepper?: boolean;
}

const CalculatorLayout: React.FC<CalculatorLayoutProps> = ({
  title,
  steps,
  activeStepIndex,
  handleBack,
  children,
  showStepper = true,
}) => {
  // const { session, logout } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const { width } = useWindowSize();
  const theme = useTheme();
  const isMobile = width < theme.breakpoints.values.md;
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open: boolean) => () => setDrawerOpen(open);

  const navigationItems = [
    {
      text: "Dashboard",
      icon: <DashboardIcon />,
      path: "/",
      disabled: false,
    },
    {
      text: "Zakat Calculator",
      icon: <CalculateIcon />,
      path: "/calculators/zakat",
    },
    {
      text: "Financial Health Plan",
      icon: <CalculateIcon />,
      path: "/calculators/financial-health-plan",
    },
    {
      text: "Net Worth Calculator",
      icon: <CalculateIcon />,
      path: "/calculators/net-worth",
    },
    { text: "Hajj Calculator", icon: <EventIcon />, path: "/calculators/hajj" },
  ];

  const stepperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobile && stepperRef.current) {
      const stepNodes = stepperRef.current.querySelectorAll(".MuiStep-root");
      const activeNode = stepNodes[activeStepIndex];
      if (activeNode) {
        activeNode.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [activeStepIndex, isMobile]);

  const DrawerList = (
    <Box
      sx={{
        width: 250,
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
        {navigationItems.map((item) => {
          const isCurrentPath = pathname === item.path;
          const isDisabled = item.disabled || isCurrentPath;
          return (
            <ListItem
              key={item.text}
              disablePadding
            >
              <ListItemButton
                disabled={isDisabled}
                onClick={() => !isDisabled && router.push(item.path)}
                sx={{
                  color: isDisabled ? "#BF0401" : "#000",
                  opacity: isDisabled ? 0.5 : 1,
                  "&:hover": {
                    backgroundColor: "#FFE4E3",
                    color: "#BF0401",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "#BF0401" }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <PageLayout>
      {isMobile ? (
        <>
        <div className="flex flex-col min-h-screen w-full">
    
          <div className="py-6 flex items-center gap-3">
            <div
              onClick={handleBack}
              className="cursor-pointer bg-white rounded-full p-1 shadow-sm"
              >
              <Image
                src="/assets/images/back.png"
                alt="Back"
                width={24}
                height={24}
                />
            </div>
            <h2 className="text-[16px] font-semibold text-[#BF0401]">
              {title}
            </h2>
          </div>
          {showStepper && (
            <div
            ref={stepperRef}
            className="overflow-x-auto no-scrollbar py-4"
            >
              <Stepper
                activeStep={activeStepIndex}
                connector={<QontoConnector />}
                sx={{ width: "max-content", minWidth: "100%" }}
                >
                {steps.map((label, index) => (
                  <Step key={index}>
                    <StepLabel
                      StepIconComponent={QontoStepIcon}
                      sx={{
                        "& .MuiStepLabel-label": {
                          fontSize: "14px",
                          whiteSpace: "nowrap",
                        },
                      }}
                      >
                      {label}
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
            </div>
          )}
          <Box sx={{ mt: 2, px: 2 }}>{children}</Box>
        </div>
        </>
      ) : (
        <>
        <div className="flex flex-col items-center w-full">
          <div className="w-full">
            
            <div className="w-full relative pt-12">
              <div className="absolute left-0 top-12 flex items-center gap-4">
                <div
                  onClick={handleBack}
                  className="cursor-pointer bg-white rounded-full p-1 hover:shadow-lg transition-all"
                  >
                  <Image
                    width={34}
                    height={34}
                    src="/assets/images/back.png"
                    alt="back"
                    />
                </div>
                <h2 className="text-[20px] font-semibold text-[#BF0401]">
                  {title}
                </h2>
              </div>
              <Box sx={{ width: "100%", margin: "auto", pt: 12 }}>
                {showStepper && (
                  <Stepper
                  activeStep={activeStepIndex}
                  connector={<QontoConnector />}
                  >
                    {steps.map((label) => (
                      <Step key={label}>
                        <StepLabel
                          StepIconComponent={QontoStepIcon}
                          sx={{ "& .MuiStepLabel-label": { fontSize: "18px" } }}
                          >
                          {label}
                        </StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                )}
                <Box sx={{ mt: 8, display: "flex", justifyContent: "center" }}>
                  {children}
                </Box>
              </Box>
            </div>
          </div>
        </div>
      </>
      )}
    </PageLayout>
  );
};

export default CalculatorLayout;
