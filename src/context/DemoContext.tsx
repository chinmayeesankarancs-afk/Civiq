"use client";

import React, { createContext, useContext, useState } from "react";
import { AuditRecord, NGOOrganization, LocationRecord } from "@/types";
import { MOCK_NGOS, MOCK_AUDITS, MOCK_LOCATIONS } from "@/data/mock-data";

interface DemoContextType {
  activeNgo: NGOOrganization;
  setActiveNgo: (ngo: NGOOrganization) => void;
  audits: AuditRecord[];
  locations: LocationRecord[];
  ngos: NGOOrganization[];
  addAudit: (audit: AuditRecord) => void;
  deleteAudit: (id: string) => void;
  deleteLocation: (id: string) => void;
  deleteNgo: (id: string) => void;
  isDemoActive: boolean;
  activateDemo: () => void;
  resetDemoData: () => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [activeNgo, setActiveNgo] = useState<NGOOrganization>(MOCK_NGOS[0]);
  const [audits, setAudits] = useState<AuditRecord[]>(MOCK_AUDITS);
  const [locations, setLocations] = useState<LocationRecord[]>(MOCK_LOCATIONS);
  const [ngos, setNgos] = useState<NGOOrganization[]>(MOCK_NGOS);
  const [isDemoActive, setIsDemoActive] = useState(false);

  const activateDemo = () => {
    setIsDemoActive(true);
    setActiveNgo(MOCK_NGOS[0]);
  };

  const addAudit = (newAudit: AuditRecord) => {
    setAudits((prev) => [newAudit, ...prev]);
    // Also check if location exists, if not add it
    setLocations((prev) => {
      if (prev.some((loc) => loc.id === newAudit.locationId)) return prev;
      return [
        {
          id: newAudit.locationId,
          name: newAudit.locationName,
          type: newAudit.locationType,
          address: newAudit.address,
          activity: newAudit.proposedActivity,
          date: newAudit.visitDate,
          ngoId: MOCK_NGOS[0].id,
        },
        ...prev,
      ];
    });
  };

  const deleteAudit = (id: string) => {
    setAudits((prev) => prev.filter((a) => a.id !== id));
  };

  const deleteLocation = (id: string) => {
    setLocations((prev) => prev.filter((l) => l.id !== id));
    setAudits((prev) => prev.filter((a) => a.locationId !== id));
  };

  const deleteNgo = (id: string) => {
    setNgos((prev) => prev.filter((n) => n.id !== id));
  };

  const resetDemoData = () => {
    setAudits(MOCK_AUDITS);
    setLocations(MOCK_LOCATIONS);
    setNgos(MOCK_NGOS);
    setActiveNgo(MOCK_NGOS[0]);
  };

  return (
    <DemoContext.Provider
      value={{
        activeNgo,
        setActiveNgo,
        audits,
        locations,
        ngos,
        addAudit,
        deleteAudit,
        deleteLocation,
        deleteNgo,
        isDemoActive,
        activateDemo,
        resetDemoData,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return context;
}
