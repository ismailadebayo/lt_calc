"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  const calculators = [
    { 
      name: "Zakat Calculator", 
      href: "/calculators/zakat",
      icon: "/assets/images/zakatIcon.png"
    },
    { 
      name: "Financial Health Plan", 
      href: "/calculators/financial-health-plan",
      icon: "/assets/images/calculators.png"
    },
    { 
      name: "Net Worth Calculator", 
      href: "/calculators/net-worth",
      icon: "/assets/images/calNetWorth.png"
    },
    { 
      name: "Hajj Calculator", 
      href: "/calculators/hajj",
      icon: "/assets/images/hajj.png"
    },
  ];

  return (
    <footer className="w-full bg-[#272727] text-white py-16 mt-8">
      <div className="max-w-8xl mx-auto px-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Image
              width={180}
              height={45}
              src="/assets/images/Lotus-Logo-white.webp"
              alt="Lotus Capital"
              className="h-12 w-auto"
            />
            <p className="text-sm text-gray-300 leading-relaxed">
              Lotus Capital Limited is a full-service ethical investment management company specializing in Asset Management, Private Wealth Management, and Financial Advisory services. Lotus Capital Ltd and All our financial products are registered and regulated by the Securities and Exchange Commission, Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/" 
                  className="text-sm text-gray-300 hover:text-[#BF0401] transition-colors"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <a 
                  href="https://lotuscapitallimited.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-300 hover:text-[#BF0401] transition-colors"
                >
                  Start Investing
                </a>
              </li>
            </ul>
          </div>

          {/* Calculators */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Calculators</h3>
            <ul className="space-y-3">
              {calculators.map((calc, index) => (
                <li key={index}>
                  <Link 
                    href={calc.href}
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#BF0401] transition-colors group"
                  >
                    <div className="w-4 h-4 relative flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
                      <Image
                        width={16}
                        height={16}
                        src={calc.icon}
                        alt={calc.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span>{calc.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-600 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Lotus Capital Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a 
              href="https://www.lotuscapitallimited.com/privacy-policy-2/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-[#BF0401] transition-colors"
            >
              Privacy Policy
            </a>
            <a 
              href="https://lotuscapitallimited.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-[#BF0401] transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
