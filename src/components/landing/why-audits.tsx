import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TreePlantingIllustration } from "@/components/illustrations/tree-planting";
import { BeachCleaningIllustration } from "@/components/illustrations/beach-cleaning";
import { WallPaintingIllustration } from "@/components/illustrations/wall-painting";
import { Check, ShieldAlert, Sparkles, Scale } from "lucide-react";

export const WhyAuditsSection = () => {
  return (
    <section id="features" className="py-20 bg-[#F3EFE6]/30 border-t border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="mustard">Ground Reality Audits</Badge>
          <h2 className="font-poppins text-3xl sm:text-4xl font-bold text-[#2D241E]">
            Tailored Audits for Every Community Site
          </h2>
          <p className="text-base sm:text-lg text-[#665A51]">
            Different locations have vastly different service requirements. CIVIQ dynamically adjusts audit fields based on site type.
          </p>
        </div>

        {/* Location Audit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Institution / School Card */}
          <Card hoverable className="bg-[#FFFDF9]">
            <CardContent className="p-6 space-y-4">
              <TreePlantingIllustration className="w-full h-44 rounded-2xl bg-[#FAF8F5] p-2" />
              <Badge variant="sage">Institutions & Schools</Badge>
              <h3 className="font-poppins text-xl font-bold text-[#2D241E]">
                Greenery & Infrastructure
              </h3>
              <ul className="space-y-2 text-sm text-[#665A51]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Open space available check (sq.ft)
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Tree vs flower vs medicinal plant count
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Wall painting square footage & theme
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Approachability & direction signage
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Old Age Home & Orphanages */}
          <Card hoverable className="bg-[#FFFDF9]">
            <CardContent className="p-6 space-y-4">
              <WallPaintingIllustration className="w-full h-44 rounded-2xl bg-[#FAF8F5] p-2" />
              <Badge variant="earth">Care Homes & Rehab</Badge>
              <h3 className="font-poppins text-xl font-bold text-[#2D241E]">
                Essential Resource Stocking
              </h3>
              <ul className="space-y-2 text-sm text-[#665A51]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Mobility aids (wheelchairs, walkers, canes)
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Blankets, mattress/bedding, clothes
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Adult diapers & stationery stocking
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Meal sponsorship budget calculator
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Beach Cleanup */}
          <Card hoverable className="bg-[#FFFDF9]">
            <CardContent className="p-6 space-y-4">
              <BeachCleaningIllustration className="w-full h-44 rounded-2xl bg-[#FAF8F5] p-2" />
              <Badge variant="mustard">Beaches & Parks</Badge>
              <h3 className="font-poppins text-xl font-bold text-[#2D241E]">
                Waste & Awareness Check
              </h3>
              <ul className="space-y-2 text-sm text-[#665A51]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Plastic vs organic waste accumulation
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Presence of municipal cleaning staff
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Segregated bin availability
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6244]" />
                  Frequent littering & awareness boards
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
