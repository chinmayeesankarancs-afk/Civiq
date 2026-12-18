"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/dashboard/shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, CheckSquare, X, ChevronRight } from "lucide-react";

const NOTIFICATIONS = [
  {
    id: "n1",
    title: "Beach Audit Assignment",
    description: "You have been assigned to audit Besant Nagar Beach for waste assessment.",
    time: "2 hours ago",
    date: "08 Aug 2026",
    type: "beach",
    unread: true,
    assignment: {
      title: "Besant Nagar Beach Community Audit",
      location: "Besant Nagar Beach, Chennai – 600090",
      date: "08 August 2026",
      task: "Community waste & segregation assessment",
      checklist: [
        "Observe waste accumulation areas",
        "Record waste categories (plastic, organic, mixed)",
        "Check existing waste segregation infrastructure",
        "Capture required site photographs",
        "Record accessibility observations",
        "Note food stall proximity and littering patterns",
        "Complete community audit form",
      ],
    },
  },
  {
    id: "n2",
    title: "School Visit Assigned",
    description: "A new audit has been assigned at Govt. Higher Secondary School, Adyar.",
    time: "Yesterday",
    date: "07 Aug 2026",
    type: "school",
    unread: true,
    assignment: {
      title: "Govt. Higher Secondary School Audit",
      location: "Adyar, Chennai – 600020",
      date: "10 August 2026",
      task: "Green infrastructure & wall painting assessment",
      checklist: [
        "Measure available open space (sq.ft)",
        "Assess wall condition and painting area",
        "Check accessibility and direction boards",
        "Record wheelchair access rating",
        "Photograph boundary walls and courtyard",
        "Speak with headmaster for requirements",
        "Complete institution audit form",
      ],
    },
  },
  {
    id: "n3",
    title: "Recommendation Generated",
    description: "Your Besant Nagar Beach audit has generated a recommended action.",
    time: "2 days ago",
    date: "06 Aug 2026",
    type: "recommendation",
    unread: true,
    assignment: {
      title: "Audit Recommendation Ready",
      location: "Besant Nagar Beach, Chennai",
      date: "06 August 2026",
      task: "Review AI-generated recommendation for waste awareness drive",
      checklist: [
        "Review the generated recommendation",
        "Confirm resource requirements",
        "Coordinate with NGO programme lead",
        "Schedule volunteer briefing",
        "Arrange required materials",
        "Submit activity plan for approval",
      ],
    },
  },
  {
    id: "n4",
    title: "Mission Approaching",
    description: "Your assigned beach-cleaning activity is scheduled for tomorrow.",
    time: "3 days ago",
    date: "05 Aug 2026",
    type: "reminder",
    unread: false,
    assignment: {
      title: "Beach Cleaning Activity",
      location: "Elliot's Beach, Besant Nagar, Chennai",
      date: "09 August 2026",
      task: "Waste collection and awareness drive",
      checklist: [
        "Gather 25 volunteers at 7:00 AM",
        "Distribute biodegradable collection bags",
        "Brief volunteers on waste segregation",
        "Set up awareness signboards",
        "Coordinate with municipal cleaning staff",
        "Document activity with photographs",
        "Submit completion evidence",
      ],
    },
  },
  {
    id: "n5",
    title: "Old Age Home Visit",
    description: "You have been assigned to visit Sunshine Old Age Home for resource assessment.",
    time: "4 days ago",
    date: "04 Aug 2026",
    type: "care",
    unread: false,
    assignment: {
      title: "Sunshine Old Age Home Audit",
      location: "T. Nagar, Chennai – 600017",
      date: "12 August 2026",
      task: "Mobility aid and resource needs assessment",
      checklist: [
        "Meet with superintendent",
        "Record mobility aid requirements",
        "Check blanket and clothing stock",
        "Assess meal sponsorship needs",
        "Record resident count",
        "Photograph facility conditions",
        "Complete care home audit form",
      ],
    },
  },
];

const typeIllustration = (type: string) => {
  if (type === "beach") return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="19" fill="#E8F0E9" />
      <path d="M4 26C12 22 28 26 36 22V36H4V26Z" fill="#3B6244" opacity="0.2" />
      <path d="M4 28C12 24 28 28 36 24V36H4V28Z" fill="#F3EFE6" />
      <path d="M6 22C14 18 26 22 34 18" stroke="#4E775A" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <circle cx="30" cy="10" r="6" fill="#FEF3C7" opacity="0.9" />
      <rect x="14" y="26" width="5" height="7" rx="2" fill="#4E775A" />
      <rect x="21" y="26" width="5" height="7" rx="2" fill="#D97706" />
    </svg>
  );
  if (type === "school") return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="19" fill="#FEF3C7" />
      <rect x="8" y="18" width="24" height="16" rx="3" fill="#FFFDF9" stroke="#E6E1D6" strokeWidth="1.5" />
      <path d="M6 18L20 8L34 18" fill="#D97706" opacity="0.7" />
      <rect x="16" y="24" width="8" height="10" rx="2" fill="#E6E1D6" />
      <rect x="10" y="22" width="6" height="5" rx="1.5" fill="#E8F0E9" />
      <rect x="24" y="22" width="6" height="5" rx="1.5" fill="#E8F0E9" />
    </svg>
  );
  if (type === "recommendation") return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="19" fill="#E8F0E9" />
      <circle cx="20" cy="16" r="8" fill="#FEF3C7" />
      <path d="M14 16C14 12 16 10 20 10C24 10 26 12 26 16C26 19 24 21 22 23H18C16 21 14 19 14 16Z" fill="#D97706" opacity="0.8" />
      <rect x="17" y="23" width="6" height="3" rx="1.5" fill="#78350F" opacity="0.5" />
      <circle cx="20" cy="16" r="3" fill="#FEF3C7" />
      <path d="M8 32C14 28 26 28 32 32" stroke="#4E775A" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
  if (type === "reminder") return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="19" fill="#FEF3C7" />
      <circle cx="20" cy="20" r="10" fill="#FFFDF9" stroke="#D97706" strokeWidth="1.5" />
      <path d="M20 12V20L26 24" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="20" r="1.5" fill="#D97706" />
    </svg>
  );
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="19" fill="#FDF8F3" />
      <circle cx="20" cy="14" r="6" fill="#78350F" opacity="0.6" />
      <path d="M10 30C10 22 30 22 30 30" fill="#4E775A" opacity="0.6" />
      <path d="M20 26C20 22 24 20 24 26" fill="#D97706" opacity="0.5" />
    </svg>
  );
};

export default function NotificationsPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, Record<number, boolean>>>({});

  const toggleCheck = (notifId: string, idx: number) => {
    setCheckedItems(prev => ({
      ...prev,
      [notifId]: { ...(prev[notifId] || {}), [idx]: !(prev[notifId]?.[idx]) }
    }));
  };

  const selectedNotif = NOTIFICATIONS.find(n => n.id === selected);

  if (selectedNotif) {
    const checks = checkedItems[selectedNotif.id] || {};
    return (
      <DashboardShell title="Assignment Details" greeting={selectedNotif.assignment.title}>
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#665A51] dark:text-[#C4B8A8] hover:text-[#4E775A] transition-colors mb-2"
        >
          ← Back to Notifications
        </button>

        <div className="max-w-2xl space-y-5">
          {/* Assignment card */}
          <div className="bg-[#FFFDF9] dark:bg-[#252219] border border-[#E6E1D6] dark:border-[#3A342A] rounded-3xl p-6 shadow-warm space-y-4">
            <div className="flex items-start gap-4">
              {typeIllustration(selectedNotif.type)}
              <div>
                <h2 className="font-poppins text-lg font-bold text-[#2D241E] dark:text-[#F0EBE3]">{selectedNotif.assignment.title}</h2>
                <p className="text-xs text-[#665A51] dark:text-[#C4B8A8] flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-[#4E775A]" /> {selectedNotif.assignment.location}
                </p>
                <p className="text-xs text-[#665A51] dark:text-[#C4B8A8] flex items-center gap-1 mt-0.5">
                  <Calendar className="w-3 h-3 text-[#D97706]" /> {selectedNotif.assignment.date}
                </p>
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[#E8F0E9] dark:bg-[#1E2E22] border border-[#4E775A]/20">
              <p className="text-xs font-semibold text-[#4E775A] dark:text-[#6BA07A]">Task: {selectedNotif.assignment.task}</p>
            </div>
          </div>

          {/* Illustrated checklist */}
          <div className="bg-[#FFFDF9] dark:bg-[#252219] border border-[#E6E1D6] dark:border-[#3A342A] rounded-3xl p-6 shadow-warm space-y-4">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 shrink-0">
                <rect x="4" y="8" width="24" height="22" rx="5" fill="#FFFDF9" stroke="#D97706" strokeWidth="1.5" />
                <rect x="10" y="4" width="12" height="7" rx="3" fill="#D97706" />
                <circle cx="16" cy="7.5" r="2" fill="#FFFDF9" />
                <line x1="9" y1="17" x2="23" y2="17" stroke="#E6E1D6" strokeWidth="1.5" />
                <line x1="9" y1="21" x2="23" y2="21" stroke="#E6E1D6" strokeWidth="1.5" />
                <line x1="9" y1="25" x2="18" y2="25" stroke="#E6E1D6" strokeWidth="1.5" />
              </svg>
              <div>
                <h3 className="font-poppins text-sm font-bold text-[#2D241E] dark:text-[#F0EBE3]">Your Checklist</h3>
                <p className="text-xs text-[#8C7E74]">{Object.values(checks).filter(Boolean).length}/{selectedNotif.assignment.checklist.length} completed</p>
              </div>
            </div>

            <div className="space-y-2">
              {selectedNotif.assignment.checklist.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => toggleCheck(selectedNotif.id, idx)}
                  className="w-full text-left flex items-center gap-3 p-3 rounded-2xl hover:bg-[#FAF8F5] dark:hover:bg-[#2E2A22] transition-colors"
                >
                  <div className={`w-5 h-5 rounded-lg border-2 shrink-0 flex items-center justify-center transition-all ${checks[idx] ? "bg-[#4E775A] border-[#4E775A]" : "border-[#E6E1D6] dark:border-[#3A342A]"}`}>
                    {checks[idx] && <span className="text-white text-[10px] font-bold">✓</span>}
                  </div>
                  <span className={`text-sm ${checks[idx] ? "line-through text-[#8C7E74]" : "text-[#2D241E] dark:text-[#F0EBE3] font-medium"}`}>
                    {item}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell title="Notifications" greeting="Your volunteer assignments & updates">
      <div className="max-w-2xl space-y-3">
        {NOTIFICATIONS.map((notif) => (
          <div
            key={notif.id}
            className={`bg-[#FFFDF9] dark:bg-[#252219] border rounded-2xl p-4 shadow-warm flex items-start gap-4 hover:border-[#D97706]/40 transition-all cursor-pointer ${notif.unread ? "border-[#D97706]/30" : "border-[#E6E1D6] dark:border-[#3A342A]"}`}
            onClick={() => setSelected(notif.id)}
          >
            <div className="shrink-0">{typeIllustration(notif.type)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-poppins text-sm font-bold text-[#2D241E] dark:text-[#F0EBE3] leading-tight">{notif.title}</h3>
                <div className="flex items-center gap-1.5 shrink-0">
                  {notif.unread && <span className="w-2 h-2 rounded-full bg-[#D97706] shrink-0" />}
                  <span className="text-[11px] text-[#8C7E74]">{notif.time}</span>
                </div>
              </div>
              <p className="text-xs text-[#665A51] dark:text-[#C4B8A8] mt-1 leading-relaxed">{notif.description}</p>
              <button className="mt-2 text-xs font-semibold text-[#4E775A] dark:text-[#6BA07A] flex items-center gap-1 hover:underline">
                View Details <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
