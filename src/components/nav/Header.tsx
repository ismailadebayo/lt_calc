"use client";
import React, { useState } from "react";
import Image from "next/image";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import { KeyboardArrowDown } from "@mui/icons-material";

const Navbar = ({
  isMobile,
  onMenuClick,
}: {
  isMobile?: boolean;
  onMenuClick: () => void;
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navLinks = [
    { icon: "/assets/images/dashboard.png", label: "Dashboard", href: "/" },
    // {
    //   icon: "/assets/images/globalAssests.png",
    //   label: "Global Assets",
    //   href: "#",
    // },
    // {
    //   icon: "/assets/images/family.png",
    //   label: "Family & Critical Contacts",
    //   href: "#",
    // },
    {
      icon: "/assets/images/calculators.png",
      label: "Calculators",
      href: "#",
      subLinks: [
        { label: "Zakat Calculator", href: "/calculators/zakat" },
        {
          label: "Financial Health Plan",
          href: "/calculators/financial-health-plan",
        },
        { label: "Net Worth Calculator", href: "/calculators/net-worth" },
        { label: "Hajj Calculator", href: "/calculators/hajj" },
      ],
    },
    // { icon: "/assets/images/budget.png", label: "Budget Planners", href: "#" },
    // { icon: "/assets/images/bequest.png", label: "Bequest", href: "#" },
  ];

  if (isMobile) {
    return (
      <nav className="flex items-center justify-between w-full px-4 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-4">
          <MenuIcon
            onClick={onMenuClick}
            className="cursor-pointer text-gray-700"
            sx={{ fontSize: 28, color: "#000" }}
          />
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <Image
              width={140}
              height={36}
              src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2F1671de49cf5843d7a51fa712e75458fd?format=webp&width=800&height=1200"
              alt="Lotus Capital"
              className="h-9 w-auto"
              priority
            />
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="flex items-center justify-between w-full mx-auto py-4 gap-4 z-50 relative px-4 sm:px-6 lg:px-8 max-w-8xl">
      {/* Left Section: Logo */}
      <Link href="/" className="flex items-center bg-white h-14 px-5 py-3 rounded-full shadow-sm hover:shadow-md transition-shadow">
        <Image
          width={160}
          height={40}
          src="https://cdn.builder.io/api/v1/image/assets%2Feeba54f733b34510bb51f7c9e26c3e34%2F1671de49cf5843d7a51fa712e75458fd?format=webp&width=800&height=1200"
          alt="Lotus Capital"
          className="h-10 w-auto object-contain"
          priority
        />
      </Link>

      {/* Nav Links */}
      <div className="hidden md:flex items-center justify-center bg-white h-14 w-fit px-4 py-3 rounded-full shadow-sm">
        <div className="flex items-center justify-between gap-14">
          {navLinks.map((link, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() =>
                link.subLinks && setActiveDropdown(link.label)
              }
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-2 text-gray-700 hover:text-[#BF0401] transition-colors px-2 py-1 rounded-md ${
                  activeDropdown === link.label ? "text-[#BF0401]" : ""
                }`}
              >
                <div className="w-4 h-4 relative flex-shrink-0">
                  <Image
                    width={16}
                    height={16}
                    src={link.icon}
                    alt={link.label}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-[11px] font-medium whitespace-nowrap">
                  {link.label}
                </span>
                {link.subLinks && (
                  <KeyboardArrowDown sx={{ fontSize: 14, ml: -0.5 }} />
                )}
              </Link>

              {/* Dropdown Menu */}
              {link.subLinks && activeDropdown === link.label && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#F0F0F0] overflow-hidden py-2 animate-in fade-in slide-in-from-top-1 duration-200 z-[100]">
                  {link.subLinks.map((sub, i) => (
                    <Link
                      key={i}
                      href={sub.href}
                      className="block px-6 py-3 text-[13px] text-gray-700 hover:bg-[#FFE4E3] hover:text-[#BF0401] transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Optional: Right Section (Commented out but improved for future use) */}
      {/* 
      <div className="flex items-center gap-3">
        <div className="flex items-center bg-white h-14 w-60 gap-2 px-4 rounded-full shadow-sm">
          <div className="w-5 h-5 relative flex-shrink-0">
            <Image 
              width={20} 
              height={20} 
              src="/assets/images/SearchIcon.png" 
              alt="Search"
              className="w-full h-full object-contain"
            />
          </div>
          <input
            type="text"
            placeholder="Search here"
            className="flex-1 outline-none bg-transparent text-sm text-gray-700 placeholder:text-gray-400"
          />
        </div>
        
        <button className="flex relative items-center justify-center bg-white h-14 w-14 rounded-full shadow-sm hover:shadow-md transition-shadow">
          <div className="w-4 h-4 relative">
            <Image 
              width={16} 
              height={16} 
              src="/assets/images/notification.png" 
              alt="Notifications"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="absolute top-2 right-2 bg-red-500 rounded-full w-2.5 h-2.5 border-2 border-white"></span>
        </button>
        
        <div className="flex items-center justify-center bg-white h-14 w-14 rounded-full shadow-sm overflow-hidden">
          <Image 
            width={56} 
            height={56}
            src="/assets/images/Ellipse 140.png"
            alt="User Avatar"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      */}
    </nav>
  );
};

export default Navbar;
