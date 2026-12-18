"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/dashboard/shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LocationIllustration } from "@/components/illustrations/ngo-illustrations";
import { AuditReportModal } from "@/components/ui/audit-report-modal";
import { ConfirmDeleteModal } from "@/components/ui/confirm-delete-modal";
import { useDemo } from "@/context/DemoContext";
import { AuditRecord } from "@/types";
import { MapPin, Calendar, Eye, Trash2 } from "lucide-react";

export default function AuditsPage() {
  const { audits, deleteAudit } = useDemo();
  const [selectedAudit, setSelectedAudit] = useState<AuditRecord | null>(null);
  const [deleteAuditId, setDeleteAuditId] = useState<string | null>(null);

  const auditToDelete = audits.find((a) => a.id === deleteAuditId);

  return (
    <DashboardShell title="Audits" greeting="All field audits conducted across Chennai">
      {/* Summary row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Audits", value: audits.length, color: "text-[#2D241E]", bg: "bg-[#FFFDF9] dark:bg-[#272318]" },
          { label: "Recommended", value: audits.filter(a => a.status === "recommended").length, color: "text-[#3B6244]", bg: "bg-[#E8F0E9]/60 dark:bg-[#1A2A1E]" },
          { label: "Need Attention", value: audits.filter(a => a.status === "warning").length, color: "text-[#E65100]", bg: "bg-[#FFF3E0]/60 dark:bg-[#3A2A08]" },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} border border-[#E6E1D6] dark:border-[#3C3628] rounded-2xl p-4 text-center shadow-warm`}>
            <p className={`font-poppins text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-[#665A51] dark:text-[#BFB49F] mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Audit cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-poppins text-base font-bold text-[#2D241E] dark:text-[#EDE8DF]">Recent Audits</h2>
          <Badge variant="mustard" className="text-[10px]">All Records</Badge>
        </div>

        {audits.length === 0 ? (
          <div className="text-center py-12 bg-[#FFFDF9] dark:bg-[#272318] border border-[#E6E1D6] dark:border-[#3C3628] rounded-2xl text-[#8C7E74]">
            No audit records found.
          </div>
        ) : (
          audits.map((audit) => (
            <div
              key={audit.id}
              className="bg-[#FFFDF9] dark:bg-[#272318] border border-[#E6E1D6] dark:border-[#3C3628] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4 shadow-warm hover:border-[#D97706]/30 transition-all"
            >
              {/* Location illustration thumbnail */}
              <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-[#E6E1D6] dark:border-[#3C3628]">
                <LocationIllustration type={audit.locationType} className="w-full h-full" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-poppins text-sm font-bold text-[#2D241E] dark:text-[#EDE8DF] leading-tight">{audit.locationName}</h3>
                  {audit.status === "recommended"
                    ? <Badge variant="sage" className="text-[10px] shrink-0">Verified Recommended</Badge>
                    : <Badge variant="warning" className="text-[10px] shrink-0">Action Required</Badge>
                  }
                </div>
                <p className="text-xs text-[#665A51] dark:text-[#BFB49F] flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#3B6244]" /> {audit.address}
                </p>
                <div className="flex items-center gap-3 text-[11px] text-[#8C7E74]">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {audit.visitDate}</span>
                  <span className="text-[#3B6244] font-semibold">{audit.organizationName}</span>
                  <span className="capitalize">{audit.locationType.replace("_", " ")}</span>
                </div>
              </div>

              {/* Actions - "View Audit" is Primary */}
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => setSelectedAudit(audit)}
                  className="text-xs px-4 py-2 h-auto bg-[#3B6244] hover:bg-[#2D4D34] text-white shadow-warm"
                >
                  <Eye className="w-3.5 h-3.5 mr-1.5" /> View Audit
                </Button>
                <button
                  type="button"
                  onClick={() => setDeleteAuditId(audit.id)}
                  className="p-2 rounded-xl border border-[#E65100]/30 text-[#E65100] hover:bg-[#FFF3E0] dark:hover:bg-[#3A2A08] transition-colors"
                  title="Delete Audit"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Audit Report Preview Modal */}
      <AuditReportModal
        audit={selectedAudit}
        isOpen={!!selectedAudit}
        onClose={() => setSelectedAudit(null)}
        onDelete={(id) => deleteAudit(id)}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDeleteModal
        isOpen={!!deleteAuditId}
        title="Delete Audit Record?"
        itemName={auditToDelete?.locationName}
        itemType="audit"
        description="Are you sure you want to permanently delete this audit record? This cannot be undone."
        onCancel={() => setDeleteAuditId(null)}
        onConfirm={() => {
          if (deleteAuditId) deleteAudit(deleteAuditId);
          setDeleteAuditId(null);
        }}
      />
    </DashboardShell>
  );
}
