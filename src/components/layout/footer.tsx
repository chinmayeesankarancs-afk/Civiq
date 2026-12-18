import React from "react";
import Link from "next/link";
import { Sprout, Heart, ShieldCheck, TreePine, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Footer = () => {
  return (
    <footer className="bg-[#F3EFE6] border-t border-[#E6E1D6] pt-16 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#E6E1D6]">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#3B6244] flex items-center justify-center text-white">
                <Sprout className="w-5 h-5 text-[#FEF3C7]" />
              </div>
              <span className="font-poppins text-2xl font-bold text-[#2D241E]">
                CIVIQ
              </span>
            </div>
            <p className="text-sm text-[#78350F] font-semibold italic">
              "Doing the Right Service, at the Right Place, at the Right Time."
            </p>
            <p className="text-sm text-[#665A51] max-w-md leading-relaxed">
              Helping NGOs, colleges, NSS/NCC units, and CSR teams evaluate community readiness before conducting service events.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Badge variant="sage">NGOs</Badge>
              <Badge variant="mustard">Colleges</Badge>
              <Badge variant="earth">NSS / NCC Units</Badge>
              <Badge variant="neutral">CSR Teams</Badge>
              <Badge variant="sage">Volunteers</Badge>
            </div>
          </div>

          {/* Core Navigation */}
          <div>
            <h4 className="font-poppins text-sm font-semibold text-[#2D241E] uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-[#665A51]">
              <li>
                <Link href="/auth" className="hover:text-[#3B6244] transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#3B6244] transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/audit" className="hover:text-[#3B6244] transition-colors">
                  Field Audit Wizard
                </Link>
              </li>
              <li>
                <Link href="/reports" className="hover:text-[#3B6244] transition-colors">
                  Audit Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* Ethics & Philosophy */}
          <div>
            <h4 className="font-poppins text-sm font-semibold text-[#2D241E] uppercase tracking-wider mb-4">
              Design Philosophy
            </h4>
            <ul className="space-y-2.5 text-sm text-[#665A51]">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3B6244]" />
                Human-in-the-loop AI
              </li>
              <li className="flex items-center gap-2">
                <TreePine className="w-4 h-4 text-[#3B6244]" />
                Explainable Interventions
              </li>
              <li className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#3B6244]" />
                Community-first Design
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C7E74]">
          <p>© {new Date().getFullYear()} CIVIQ. Community Readiness & Intervention Recommendation System.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" /> for social & environmental impact.
          </p>
        </div>
      </div>
    </footer>
  );
};
