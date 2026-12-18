"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sprout, Play, LogIn, UserPlus } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export const Navbar = () => {
  const router = useRouter();
  const { activateDemo } = useDemo();

  const handleDemoClick = () => {
    activateDemo();
    router.push("/dashboard");
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-[#3B6244] flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
              <Sprout className="w-5 h-5 text-[#FEF3C7]" />
            </div>
            <div>
              <span className="font-poppins text-xl font-bold text-[#2D241E] tracking-tight">CIVIQ</span>
              <p className="text-[10px] text-[#665A51] font-medium hidden sm:block leading-none">Community Readiness System</p>
            </div>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#665A51]">
            <Link href="/#mission" className="hover:text-[#3B6244] transition-colors">Mission</Link>
            <Link href="/#how-it-works" className="hover:text-[#3B6244] transition-colors">How It Works</Link>
            <Link href="/#features" className="hover:text-[#3B6244] transition-colors">Features</Link>
            <Link href="/#impact" className="hover:text-[#3B6244] transition-colors">Impact</Link>
          </nav>

          {/* Actions: Login | Sign Up | Demo */}
          <div className="flex items-center gap-2">
            <Link href="/auth">
              <Button variant="ghost" size="sm" className="text-xs hidden sm:inline-flex gap-1.5">
                <LogIn className="w-3.5 h-3.5" /> Login
              </Button>
            </Link>
            <Link href="/auth">
              <Button variant="outline" size="sm" className="text-xs hidden sm:inline-flex gap-1.5">
                <UserPlus className="w-3.5 h-3.5" /> Sign Up
              </Button>
            </Link>
            <button
              onClick={handleDemoClick}
              type="button"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#78350F] border border-[#D97706]/40 hover:bg-[#F3EFE6] transition-colors"
            >
              <Play className="w-3 h-3 fill-[#D97706] text-[#D97706]" />
              Demo
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
