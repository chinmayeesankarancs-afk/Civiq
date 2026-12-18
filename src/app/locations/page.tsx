"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/dashboard/shell";
import { Badge } from "@/components/ui/badge";
import { LocationIllustration } from "@/components/illustrations/ngo-illustrations";
import { AuditReportModal } from "@/components/ui/audit-report-modal";
import { ConfirmDeleteModal } from "@/components/ui/confirm-delete-modal";
import { useDemo } from "@/context/DemoContext";
import { AuditRecord } from "@/types";
import { MapPin, Search, Eye, Download, Trash2, Filter } from "lucide-react";

export default function LocationsPage() {
  const { locations, audits, deleteLocation, deleteAudit } = useDemo();
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedAudit, setSelectedAudit] = useState<AuditRecord | null>(null);
  const [deleteLocId, setDeleteLocId] = useState<string | null>(null);

  const locToDelete = locations.find((l) => l.id === deleteLocId);

  const filteredLocations = locations.filter((loc) => {
    const matchesSearch =
      loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || loc.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleDownloadReport = (audit: AuditRecord) => {
    const reportText = `==================================================
CIVIQ - COMMUNITY READINESS AUDIT REPORT
==================================================
Audit ID: ${audit.id.toUpperCase()}
Visit Date: ${audit.visitDate}
Auditor: ${audit.auditorName}
Organisation: ${audit.organizationName}

LOCATION DETAILS:
-----------------
Name: ${audit.locationName}
Type: ${audit.locationType.replace("_", " ")}
Address: ${audit.address}
Authority Contact: ${audit.authority.name} (${audit.authority.phone})

RECOMMENDED GROUND ACTIVITY:
----------------------------
Activity: ${audit.betterRecommendation?.activity || audit.proposedActivity}
Impact Score: ${audit.betterRecommendation?.impactScore || audit.suitabilityScore}%

==================================================
CIVIQ Platform · Verified Community Readiness Data
==================================================`;

    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `CIVIQ_Audit_Report_${audit.locationName.replace(/[^a-zA-Z0-9]/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell title="Community Locations" greeting="Community sites audited across Chennai">
      
      {/* ── Search & Filter Controls (Frame 3 Header Style) ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] p-4 rounded-3xl shadow-warm">
        {/* Search input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#8E8170] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search locations..."
            className="w-full bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838] rounded-2xl pl-10 pr-4 py-2 text-xs font-semibold text-[#2C241B] dark:text-[#EFEADB] focus:outline-none focus:border-[#3E5B47]"
          />
        </div>

        {/* Filter dropdown */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[#3E5B47] dark:text-[#E8B65A] shrink-0" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full sm:w-44 bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838] rounded-2xl px-3 py-2 text-xs font-bold text-[#2C241B] dark:text-[#EFEADB] focus:outline-none focus:border-[#3E5B47]"
          >
            <option value="all">All Types</option>
            <option value="institution">Schools & Institutions</option>
            <option value="old_age_home">Old Age Homes</option>
            <option value="orphanage">Orphanages</option>
            <option value="beach">Beaches</option>
            <option value="park">Parks</option>
          </select>
        </div>
      </div>

      {/* ── Grid of Location Cards (Frame 3 Style) ── */}
      {filteredLocations.length === 0 ? (
        <div className="text-center py-12 bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl text-[#8E8170]">
          No locations match your search filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLocations.map((loc) => {
            const auditList = audits.filter(
              (a) => a.locationId === loc.id || a.locationName === loc.name
            );
            const primaryAudit = auditList[0];

            return (
              <div
                key={loc.id}
                className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl overflow-hidden shadow-warm hover:border-[#DFA84B] transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Hand-Drawn Scene Illustration Banner */}
                  <div className="h-36 overflow-hidden relative border-b border-[#E5DCB8] dark:border-[#324838]">
                    <LocationIllustration type={loc.type} className="w-full h-full" />
                    <button
                      type="button"
                      onClick={() => setDeleteLocId(loc.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-xl bg-[#FAF6EC]/90 dark:bg-[#233428]/90 border border-[#D76B4D]/40 text-[#D76B4D] hover:bg-[#D76B4D] hover:text-white transition-colors shadow-sm cursor-pointer"
                      title="Delete Location"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-5 space-y-2 text-center">
                    <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
                      {loc.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#6B5E4F] dark:text-[#B2C4B5] capitalize">
                      {loc.type.replace("_", " ")}
                    </p>
                    <Badge variant="sage" className="text-[10px] mt-1 inline-block">
                      {auditList.length} {auditList.length === 1 ? "Audit" : "Audits"}
                    </Badge>
                  </div>
                </div>

                {/* Actions: View Audit Primary, Download Secondary */}
                <div className="p-5 pt-0">
                  <div className="flex gap-2 pt-3 border-t border-[#E5DCB8] dark:border-[#324838]">
                    <button
                      type="button"
                      onClick={() => primaryAudit && setSelectedAudit(primaryAudit)}
                      disabled={!primaryAudit}
                      className={`flex-1 py-2.5 rounded-2xl text-xs font-bold shadow-warm transition-colors flex items-center justify-center gap-1.5 ${
                        primaryAudit
                          ? "bg-[#3E5B47] hover:bg-[#2F4737] text-white cursor-pointer"
                          : "bg-[#E5DCB8] text-[#8E8170] cursor-not-allowed opacity-60"
                      }`}
                    >
                      <Eye className="w-4 h-4" /> View Audit
                    </button>

                    <button
                      type="button"
                      onClick={() => primaryAudit && handleDownloadReport(primaryAudit)}
                      disabled={!primaryAudit}
                      className={`flex-1 py-2.5 rounded-2xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border ${
                        primaryAudit
                          ? "bg-[#F5EED8] dark:bg-[#1D2A20] border-[#E5DCB8] dark:border-[#324838] text-[#7D5335] dark:text-[#E8B65A] hover:bg-[#E5DCB8] cursor-pointer"
                          : "bg-[#E5DCB8] text-[#8E8170] cursor-not-allowed opacity-60"
                      }`}
                    >
                      <Download className="w-4 h-4" /> Download
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Audit Report Preview Modal */}
      <AuditReportModal
        audit={selectedAudit}
        isOpen={!!selectedAudit}
        onClose={() => setSelectedAudit(null)}
        onDelete={(id) => deleteAudit(id)}
      />

      {/* Confirm Delete Location Modal */}
      <ConfirmDeleteModal
        isOpen={!!deleteLocId}
        title="Delete Location?"
        itemName={locToDelete?.name}
        itemType="location"
        description="Are you sure you want to delete this location record and its associated audit data?"
        onCancel={() => setDeleteLocId(null)}
        onConfirm={() => {
          if (deleteLocId) deleteLocation(deleteLocId);
          setDeleteLocId(null);
        }}
      />
    </DashboardShell>
  );
}
