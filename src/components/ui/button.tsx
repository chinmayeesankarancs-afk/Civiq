import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      children,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-bold rounded-2xl transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98] cursor-pointer";

    const variants = {
      primary:
        "bg-[#3E5B47] text-[#FAF6EC] hover:bg-[#2F4737] shadow-warm border border-[#2F4737]",
      secondary:
        "bg-[#DFA84B] text-[#1E281F] hover:bg-[#C59035] shadow-warm border border-[#C59035]",
      accent:
        "bg-[#F5EED8] text-[#7D5335] hover:bg-[#E5DCB8] border border-[#E5DCB8]",
      outline:
        "border border-[#E5DCB8] dark:border-[#324838] bg-[#FAF6EC] dark:bg-[#233428] text-[#2C241B] dark:text-[#EFEADB] hover:bg-[#F6F2E8]",
      ghost:
        "text-[#2C241B] dark:text-[#EFEADB] hover:bg-[#E8EEDC] dark:hover:bg-[#2C3F31]",
      danger:
        "bg-[#D76B4D] text-white hover:bg-[#C55739] shadow-warm border border-[#C55739]",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs gap-1.5",
      md: "px-6 py-2.5 text-xs gap-2",
      lg: "px-8 py-3.5 text-sm gap-2.5",
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
