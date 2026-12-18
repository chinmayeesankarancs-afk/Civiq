"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { XCircle, ThumbsUp, Sparkles, ArrowRight, Play } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export const ImpactDemoSection = () => {
  const router = useRouter();
  const { activateDemo } = useDemo();

  const handleDemoClick = () => {
    activateDemo();
    router.push("/dashboard");
  };

  return (
    <section id="impact" className="py-16 bg-[#FAF8F5] border-t border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left */}
          <div className="lg:col-span-5 space-y-4">
            <Badge variant="sage">See CIVIQ in Action</Badge>
            <h2 className="font-poppins text-3xl font-bold text-[#2D241E]">
              Finding What the Community Actually Needs
            </h2>
            <p className="text-sm text-[#665A51] leading-relaxed">
              CIVIQ audits the ground reality and identifies what is unnecessary — then surfaces what will create real impact.
            </p>
            <button
              onClick={handleDemoClick}
              type="button"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#4E775A] text-white hover:bg-[#3B6244] shadow-warm transition-colors"
            >
              <Play className="w-4 h-4 fill-white" />
              Explore Demo
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Visual comparison card */}
          <div className="lg:col-span-7">
            <Card className="bg-[#FFFDF9] border-[#D97706]/30 shadow-warm p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#E6E1D6] pb-3">
                <div>
                  <p className="text-xs font-bold text-[#2D241E]">Sample Audit</p>
                  <p className="text-xs text-[#665A51]">Besant Nagar Beach, Chennai</p>
                </div>
                <Badge variant="sage">Audit Complete</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* NOT NEEDED */}
                <div className="p-4 rounded-2xl bg-[#FFF3E0] border border-[#E65100]/30 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-[#E65100]/10 flex items-center justify-center">
                      <XCircle className="w-4 h-4 text-[#E65100]" />
                    </div>
                    <span className="font-bold text-[#78350F] uppercase text-[10px] tracking-wider">Not Needed Here</span>
                  </div>
                  {/* Small illustration */}
                  <div className="flex justify-center py-1">
                    <svg viewBox="0 0 70 50" fill="none" className="w-20 h-14 opacity-60">
                      <path d="M20 35V22" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="20" cy="16" r="8" fill="#78350F" opacity="0.4" />
                      <path d="M35 35V18" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="35" cy="12" r="10" fill="#78350F" opacity="0.4" />
                      <path d="M50 35V22" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="50" cy="16" r="8" fill="#78350F" opacity="0.4" />
                      <line x1="8" y1="8" x2="62" y2="44" stroke="#E65100" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h4 className="font-poppins font-bold text-sm text-[#2D241E]">Tree Plantation</h4>
                  <p className="text-[#E65100] font-bold">38% suitability</p>
                </div>

                {/* ACTUALLY NEEDED */}
                <div className="p-4 rounded-2xl bg-[#E8F0E9] border border-[#4E775A]/30 space-y-3 shadow-warm">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-[#4E775A]/15 flex items-center justify-center">
                      <ThumbsUp className="w-4 h-4 text-[#4E775A]" />
                    </div>
                    <span className="font-bold text-[#4E775A] uppercase text-[10px] tracking-wider">Actually Needed</span>
                  </div>
                  {/* Small illustration */}
                  <div className="flex justify-center py-1">
                    <svg viewBox="0 0 70 50" fill="none" className="w-20 h-14">
                      <path d="M5 38C20 32 50 36 65 32V46H5V38Z" fill="#F3EFE6" />
                      <rect x="18" y="32" width="8" height="12" rx="3" fill="#4E775A" />
                      <rect x="30" y="32" width="8" height="12" rx="3" fill="#D97706" />
                      <rect x="42" y="32" width="8" height="12" rx="3" fill="#78350F" />
                      <path d="M8 28C20 24 50 28 62 24" stroke="#4E775A" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                      <circle cx="55" cy="12" r="8" fill="#FEF3C7" opacity="0.9" />
                      <circle cx="55" cy="12" r="4" fill="#D97706" opacity="0.6" />
                    </svg>
                  </div>
                  <h4 className="font-poppins font-bold text-sm text-[#2D241E]">Waste Collection & Segregation</h4>
                  <div className="flex items-center gap-2">
                    <span className="font-poppins text-xl font-bold text-[#4E775A]">94%</span>
                    <span className="text-[#4E775A] font-semibold">Impact Score</span>
                  </div>
                </div>
              </div>

              {/* Here's Why */}
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] text-xs space-y-1.5">
                <span className="font-bold text-[#78350F] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                  Here's Why
                </span>
                <p className="text-[#665A51]">
                  ✓ Sandy shoreline soil is unsuited for tree sapling root anchoring. ✓ High plastic waste near 12 food stalls with no segregation bins.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
