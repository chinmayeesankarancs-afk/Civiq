"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroCommunityIllustration } from "@/components/illustrations/hero-community";
import { Sprout, ArrowRight, Play } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export const HeroSection = () => {
  const router = useRouter();
  const { activateDemo } = useDemo();

  const handleDemoClick = () => {
    activateDemo();
    router.push("/dashboard");
  };

  return (
    <section className="relative pt-6 pb-16 md:py-20 overflow-hidden">
      {/* Warm background auras */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#FEF3C7] rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#E8F0E9] rounded-full blur-3xl opacity-60 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left: Illustration first */}
          <div className="order-2 lg:order-1 relative">
            <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-3xl p-6 shadow-warm">
              <HeroCommunityIllustration className="w-full h-auto drop-shadow-xs" />
              <div className="mt-4 pt-4 border-t border-[#E6E1D6] grid grid-cols-3 gap-2 text-center text-xs text-[#665A51]">
                <div className="p-2 rounded-xl bg-[#FAF8F5]">
                  <span className="font-bold text-[#3B6244] block">10–15 Min</span>
                  Field Audit
                </div>
                <div className="p-2 rounded-xl bg-[#FAF8F5]">
                  <span className="font-bold text-[#D97706] block">Explainable</span>
                  AI Rationale
                </div>
                <div className="p-2 rounded-xl bg-[#FAF8F5]">
                  <span className="font-bold text-[#78350F] block">Zero Waste</span>
                  Social Impact
                </div>
              </div>
            </div>
          </div>

          {/* Right: Concise headline + CTAs */}
          <div className="order-1 lg:order-2 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 bg-[#FFFDF9] border border-[#E6E1D6] px-4 py-1.5 rounded-full shadow-xs">
              <Sprout className="w-4 h-4 text-[#3B6244]" />
              <span className="text-xs font-semibold text-[#78350F]">
                Right Service · Right Place · Right Time
              </span>
            </div>

            <h1 className="font-poppins text-4xl sm:text-5xl font-bold text-[#2D241E] leading-[1.15] tracking-tight">
              Community Service,{" "}
              <span className="text-[#3B6244] underline decoration-[#FEF3C7] decoration-wavy decoration-2">
                Guided by Care.
              </span>
            </h1>

            <p className="text-base text-[#665A51] leading-relaxed max-w-md">
              CIVIQ helps NGOs and volunteer teams audit community sites and find the highest-impact service activity.
            </p>

            <div className="flex flex-wrap gap-2 text-xs">
              <Badge variant="sage">NGOs & NSS Units</Badge>
              <Badge variant="mustard">Care Homes & Schools</Badge>
              <Badge variant="earth">Beaches & Parks</Badge>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link href="/auth">
                <Button size="lg" className="shadow-warm w-full sm:w-auto text-sm">
                  Start Community Audit
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>

              <button
                onClick={handleDemoClick}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold border border-[#D97706]/40 text-[#78350F] bg-[#FFFDF9] hover:bg-[#FEF3C7]/40 transition-colors"
              >
                <Play className="w-4 h-4 fill-[#D97706] text-[#D97706] mr-1.5" />
                Explore Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
