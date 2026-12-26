import clsx from "clsx";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface IButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  fullWidth?: boolean;
  mobileFull?: boolean;
  disabled?: boolean;
  success?: boolean;
  danger?: boolean;
  dark?: boolean;
  variant?: "outlined" | "contained";
  halfwidth?: boolean;
  mdWidth?: boolean;
}

export const RButton = ({
  children,
  fullWidth,
  halfwidth,
  mdWidth,
  mobileFull,
  disabled,
  success,
  danger,
  dark,
  variant = "contained",
  ...props
}: IButton) => {
  return (
    <button
      {...props}
      disabled={disabled}
      className={clsx(
        "rounded-t-[30px] rounded-b-[30px] py-3 px-4 text-center capitalize transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-offset-2",
        {
          // Width settings
          "w-full": fullWidth,
          "w-full max-w-[214px]": halfwidth,
          "w-full max-w-[129px]": mdWidth,
          "w-full max-w-[396px] h-full flex items-center justify-center":
            mobileFull,

          /*** Disabled State (highest priority) ***/
          "bg-gray-300 text-gray-500 cursor-not-allowed hover:bg-gray-300":
            disabled && variant === "contained",
          "border border-gray-300 text-gray-400 cursor-not-allowed hover:bg-transparent hover:text-gray-400":
            disabled && variant === "outlined",

          /*** Contained Variant (when not disabled) ***/
          // Dark contained
          "bg-[#272727] text-white hover:bg-[#1C1C1C]":
            !disabled && dark && variant === "contained",
          // Success contained
          "bg-green-500 text-white hover:bg-green-600":
            !disabled && !dark && success && variant === "contained",
          // Danger contained
          "bg-[#BF0401] text-white hover:bg-[#8B0301]":
            !disabled && !dark && !success && danger && variant === "contained",
          // Primary contained (default)
          "bg-primary text-white hover:bg-secondary":
            !disabled && !dark && !success && !danger && variant === "contained",

          /*** Outlined Variant (when not disabled) ***/
          // Dark outlined
          "bg-white border border-[#272727] text-[#272727] hover:bg-[#272727] hover:text-white":
            !disabled && dark && variant === "outlined",
          // Success outlined
          "bg-white border border-green-500 text-green-500 hover:bg-green-500 hover:text-white":
            !disabled && !dark && success && variant === "outlined",
          // Danger outlined
          "bg-white border border-[#BF0401] text-[#BF0401] hover:bg-[#BF0401] hover:text-white":
            !disabled && !dark && !success && danger && variant === "outlined",
          // Primary outlined (default)
          "bg-white border border-primary text-primary hover:bg-primary hover:text-white":
            !disabled && !dark && !success && !danger && variant === "outlined",
        }
      )}
    >
      {children}
    </button>
  );
};
