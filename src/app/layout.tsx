import type { Metadata } from "next";
import "./globals.css";
import { PrimeReactProvider } from 'primereact/api';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Lotus Capital",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3PCK6T65C5"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag() { dataLayer.push(arguments); }
            gtag("js", new Date());
            gtag("config", "G-3PCK6T65C5", {
              page_title: "Lotus Capital Calculator",
              page_location: "https://financetools.lotuscapitallimited.com/",
              send_page_view: true,
              cookie_flags: "SameSite=None;Secure",
            });
          `}
        </Script>
      </head>
      <body className="antialiased">
        <PrimeReactProvider>
          {children}
        </PrimeReactProvider>
      </body>
    </html>
  );
}