import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, HeartHandshake, CheckCircle2 } from "lucide-react";

export const MissionSection = () => {
  return (
    <section id="mission" className="py-16 bg-[#F3EFE6]/40 border-y border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
          <Badge variant="mustard">Our Mission</Badge>
          <h2 className="font-poppins text-3xl font-bold text-[#2D241E]">
            Every Volunteer Hour Should Count
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="border-[#E65100]/20 bg-[#FFFDF9]">
            <CardContent className="p-6 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FFF3E0] flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-[#E65100]" />
              </div>
              <h3 className="font-poppins text-base font-bold text-[#2D241E]">Without Ground Audits</h3>
              <div className="space-y-2 text-xs text-[#665A51]">
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] flex items-center gap-2">
                  <span className="text-[#E65100] font-bold shrink-0">✕</span>
                  Saplings planted in shaded yards with no soil check.
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] flex items-center gap-2">
                  <span className="text-[#E65100] font-bold shrink-0">✕</span>
                  Stationery donated to senior homes that need mobility aids.
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#3B6244]/30 bg-[#FFFDF9] shadow-warm">
            <CardContent className="p-6 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#E8F0E9] flex items-center justify-center">
                <HeartHandshake className="w-5 h-5 text-[#3B6244]" />
              </div>
              <h3 className="font-poppins text-base font-bold text-[#2D241E]">With CIVIQ Audits</h3>
              <div className="space-y-2 text-xs text-[#2D241E]">
                <div className="p-3 rounded-xl bg-[#E8F0E9]/60 border border-[#3B6244]/20 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3B6244] shrink-0" />
                  10-min audit records physical needs & available space.
                </div>
                <div className="p-3 rounded-xl bg-[#E8F0E9]/60 border border-[#3B6244]/20 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3B6244] shrink-0" />
                  AI recommends the optimal intervention with clear reasoning.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
