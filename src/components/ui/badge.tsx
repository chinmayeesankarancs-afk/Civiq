import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "sage" | "mustard" | "earth" | "neutral" | "warning" | "success";
  children: React.ReactNode;
}

export const Badge = ({
  className,
  variant = "sage",
  children,
  ...props
}: BadgeProps) => {
  const variants = {
    sage: "bg-[#E8F0E9] text-[#3B6244] border border-[#3B6244]/20",
    mustard: "bg-[#FEF3C7] text-[#78350F] border border-[#D97706]/30",
    earth: "bg-[#FDF8F3] text-[#78350F] border border-[#78350F]/20",
    neutral: "bg-[#F3EFE6] text-[#2D241E] border border-[#E6E1D6]",
    warning: "bg-[#FFF3E0] text-[#E65100] border border-[#E65100]/30",
    success: "bg-[#E8F5E9] text-[#2E7D32] border border-[#2E7D32]/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full tracking-wide transition-colors",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
