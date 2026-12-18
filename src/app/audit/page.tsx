"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LocationIllustration } from "@/components/illustrations/ngo-illustrations";
import { useDemo } from "@/context/DemoContext";
import { LocationType, AuditRecord, ResourceRequirements } from "@/types";
import {
  Building2,
  Heart,
  Baby,
  Waves,
  Trees,
  CheckCircle2,
  ArrowLeft,
  Upload,
  Sliders,
  Sparkles,
  MapPin,
  Calendar,
  Mic,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp,
  Shirt,
  Bed,
  Utensils,
  BookOpen,
  PenTool,
  Smile,
  Check,
  AlertCircle,
} from "lucide-react";

// Autofill presets per location type — all Chennai
const LOCATION_PRESETS: Record<
  LocationType,
  {
    name: string;
    address: string;
    authority: string;
    phone: string;
    notes: string;
    activity: string;
  }
> = {
  institution: {
    name: "Govt. Higher Secondary School, Adyar",
    address: "LB Road, Adyar, Chennai – 600020",
    authority: "Headmaster S. Venkataraman",
    phone: "+91 98840 33456",
    notes: "Audited open playground and perimeter wall.",
    activity: "Tree Plantation Drive",
  },
  old_age_home: {
    name: "Sunshine Senior Care Home",
    address: "T. Nagar, Chennai – 600017",
    authority: "Sister Anitha, Superintendent",
    phone: "+91 97890 44321",
    notes: "Assessed mobility aid stock and meal requirements.",
    activity: "Mobility Aid & Meal Drive",
  },
  orphanage: {
    name: "Little Angels Children's Home",
    address: "Velachery, Chennai – 600042",
    authority: "Mrs. Deepa Nair, Trustee",
    phone: "+91 99400 88765",
    notes: "Checked storage space and educational material needs.",
    activity: "Book & Toy Drive",
  },
  beach: {
    name: "Besant Nagar Beach",
    address: "Besant Nagar, Chennai – 600090",
    authority: "Murugan S., Beach Caretaker",
    phone: "+91 98410 44512",
    notes: "Observed waste near food stalls and shoreline.",
    activity: "Beach Waste Cleanup",
  },
  park: {
    name: "Semmozhi Poonga Park",
    address: "Cathedral Road, Chennai – 600086",
    authority: "R. Balan, Park Supervisor",
    phone: "+91 98210 55678",
    notes: "Assessed open lawn area and existing tree cover.",
    activity: "Shade Tree Plantation Drive",
  },
};

export default function AuditWizardPage() {
  const router = useRouter();
  const { addAudit } = useDemo();

  // 5-Step Progress
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Location Type
  const [locationType, setLocationType] = useState<LocationType>("institution");

  // Step 2: Basic Details
  const [locationName, setLocationName] = useState(LOCATION_PRESETS.institution.name);
  const [address, setAddress] = useState(LOCATION_PRESETS.institution.address);
  const [authorityName, setAuthorityName] = useState(LOCATION_PRESETS.institution.authority);
  const [authorityPhone, setAuthorityPhone] = useState(LOCATION_PRESETS.institution.phone);
  const [visitDate, setVisitDate] = useState("2026-08-06");
  const [notes, setNotes] = useState(LOCATION_PRESETS.institution.notes);
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([
    "site_photo_1.jpg",
    "site_photo_2.jpg",
  ]);
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [voiceNoteRecorded, setVoiceNoteRecorded] = useState(true);

  // Step 3: Institution / Park Green Infra & Wall Painting
  const [openSpaceAvailable, setOpenSpaceAvailable] = useState(true);
  const [openSpaceSqFt, setOpenSpaceSqFt] = useState(650);
  const [plantationType, setPlantationType] = useState<"trees" | "flowers" | "medicinal" | "ai_choice">("medicinal");
  const [plantCount, setPlantCount] = useState(40);

  const [wallPaintingRequired, setWallPaintingRequired] = useState(true);
  const [wallAreaSqFt, setWallAreaSqFt] = useState(480);
  const [preferredTheme, setPreferredTheme] = useState<"awareness" | "nature" | "education" | "motivation" | "ai_choice">("nature");
  const [wallPhotos, setWallPhotos] = useState<string[]>(["wall_photo_1.jpg"]);

  // Accessibility Sliders (1 to 5)
  const [directionBoardsRating, setDirectionBoardsRating] = useState(2);
  const [roadVisibilityRating, setRoadVisibilityRating] = useState(4);
  const [wheelchairAccessRating, setWheelchairAccessRating] = useState(3);
  const [overallApproachability, setOverallApproachability] = useState(4);

  // Resources Checkboxes
  const [resources, setResources] = useState<ResourceRequirements>({
    clothes: true,
    blankets: true,
    wheelchair: true,
    walker: true,
    cane: false,
    adultDiapers: true,
    mattressBedding: false,
    toys: true,
    stationery: true,
    notebooks: true,
  });

  // Meal Sponsorship
  const [residentCount, setResidentCount] = useState(48);
  const [mealType, setMealType] = useState<"breakfast" | "lunch" | "dinner" | "all">("lunch");
  const [estimatedBudget, setEstimatedBudget] = useState(7200);
  const [mealFrequency, setMealFrequency] = useState<"one_time" | "weekly" | "monthly">("one_time");

  // Beach Waste Assessment Sliders (1 to 5) & Checkboxes
  const [wasteAccumulation, setWasteAccumulation] = useState(4);
  const [plasticWaste, setPlasticWaste] = useState(5);
  const [organicWaste, setOrganicWaste] = useState(2);
  const [overallCleanliness, setOverallCleanliness] = useState(2);
  const [segregatedBins, setSegregatedBins] = useState(false);
  const [cleaningStaff, setCleaningStaff] = useState(true);
  const [foodStalls, setFoodStalls] = useState(true);
  const [awarenessBoards, setAwarenessBoards] = useState(false);
  const [frequentLittering, setFrequentLittering] = useState(true);
  const [beachPhotos, setBeachPhotos] = useState<string[]>(["beach_waste_1.jpg"]);

  // Activity
  const [proposedActivity, setProposedActivity] = useState(LOCATION_PRESETS.institution.activity);

  // Review Cards Accordion Open State
  const [reviewOpenSections, setReviewOpenSections] = useState({
    basicDetails: true,
    assessment: true,
    resources: true,
  });

  const toggleReviewSection = (key: keyof typeof reviewOpenSections) => {
    setReviewOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLocationTypeChange = (type: LocationType) => {
    setLocationType(type);
    const p = LOCATION_PRESETS[type];
    setLocationName(p.name);
    setAddress(p.address);
    setAuthorityName(p.authority);
    setAuthorityPhone(p.phone);
    setNotes(p.notes);
    setProposedActivity(p.activity);

    // Set defaults appropriate for location type
    if (type === "old_age_home") {
      setResidentCount(48);
      setEstimatedBudget(7200);
    } else if (type === "orphanage") {
      setResidentCount(65);
      setEstimatedBudget(9100);
    } else if (type === "institution") {
      setResidentCount(150);
      setEstimatedBudget(15000);
    } else if (type === "park") {
      setOpenSpaceSqFt(2400);
      setPlantCount(60);
    }
  };

  const toggleResource = (key: keyof ResourceRequirements) => {
    setResources((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmitAudit = () => {
    const timestamp = Date.now();
    const newId = `audit-${timestamp.toString().slice(-4)}`;
    const locId = `loc-${timestamp.toString().slice(-4)}`;

    let suitability = 85;
    let recActivity = proposedActivity;
    let reasoningList: string[] = [];
    let itemsNeeded: string[] = [];
    let statusVal: "recommended" | "warning" = "recommended";

    if (locationType === "beach") {
      if (proposedActivity.toLowerCase().includes("tree") || proposedActivity.toLowerCase().includes("plant")) {
        suitability = 38;
        statusVal = "warning";
        recActivity = "Beach Waste Awareness & Segregation Drive";
        reasoningList = [
          "Sandy shoreline soil is unsuited for tree sapling root anchoring.",
          `High plastic waste rating (${plasticWaste}/5) recorded near active food stalls.`,
          "No public awareness boards present — waste segregation drive yields 2.4× impact.",
        ];
        itemsNeeded = ["Biodegradable Waste Bags (150)", "Awareness Signboards (8)", "Safety Gloves (30 pairs)"];
      } else {
        suitability = 94;
        statusVal = "recommended";
        recActivity = "Beach Plastic Waste Segregation & Cleanup Drive";
        reasoningList = [
          `Plastic waste rating of ${plasticWaste}/5 verified along shoreline.`,
          "Active food stalls generate daily consumer packaging waste.",
          "Volunteers can deploy 8 segregated waste stations along high-footfall areas.",
        ];
        itemsNeeded = ["Segregated Dustbins (8)", "Biodegradable Bags (200)", "Safety Gloves (40 pairs)"];
      }
    } else if (locationType === "old_age_home") {
      const needsStationery = resources.stationery || resources.notebooks;
      if (needsStationery && !resources.wheelchair && !resources.adultDiapers) {
        suitability = 42;
        statusVal = "warning";
        recActivity = "Mobility Aid & Meal Sponsorship Drive";
        reasoningList = [
          "Elderly care residents require mobility aids and health supplies over student stationery.",
          "Ground inspection recorded urgent shortage of wheelchairs, walkers, and diaper supplies.",
          `Sponsoring nutritious meals for ${residentCount} residents provides immediate direct impact.`,
        ];
        itemsNeeded = ["Wheelchairs (4)", "Walkers (8)", "Adult Diapers (50 packs)", `Sponsored Meals (${residentCount} meals)`];
      } else {
        suitability = 95;
        statusVal = "recommended";
        recActivity = "Elderly Mobility Aid & Meal Sponsorship Drive";
        reasoningList = [
          `Verified ${residentCount} residents at senior care home facility.`,
          "Ground audit confirmed wheelchair and walker accessibility requirements.",
          "Direct meal sponsorship and care kits directly benefit senior residents.",
        ];
        itemsNeeded = ["Wheelchairs (3)", "Walkers (6)", "Adult Diaper Stock", `Nutritious Meal Service (${residentCount} meals)`];
      }
    } else if (locationType === "orphanage") {
      suitability = 88;
      statusVal = "recommended";
      recActivity = "STEM Learning Kit & Storybook Workshop";
      reasoningList = [
        `Verified ${residentCount} school-going children at the facility.`,
        "Checked storage capacity and learning material requirements on site.",
        "Interactive storybook & STEM kits offer high educational engagement.",
      ];
      itemsNeeded = ["Notebook Sets (120)", "STEM Activity Kits (30)", `Sponsored Dinner (${residentCount} meals)`];
    } else if (locationType === "institution") {
      suitability = 91;
      statusVal = "recommended";
      recActivity = openSpaceAvailable
        ? "Shade Tree Plantation & Educational Wall Murals"
        : "Wall Murals & Classroom Material Support";
      reasoningList = [
        `${openSpaceSqFt} sq.ft open yard verified on site.`,
        `${wallAreaSqFt} sq.ft perimeter wall suitable for ${preferredTheme} murals.`,
        `Approachability score rated ${overallApproachability}/5 with good road visibility.`,
      ];
      itemsNeeded = ["Native Saplings (40)", "Eco Paint (20L)", "Direction Boards (3)"];
    } else {
      // Park
      suitability = 85;
      statusVal = "recommended";
      recActivity = "Native Shade Tree & Park Beautification Drive";
      reasoningList = [
        `${openSpaceSqFt} sq.ft open lawn area confirmed — ideal for native shade trees.`,
        "High foot traffic public park benefits directly from shade tree cover.",
        `Approachability score rated ${overallApproachability}/5.`,
      ];
      itemsNeeded = ["Native Saplings (60)", "Compost Bags (20)", "Watering Cans (10)"];
    }

    const newAuditRecord: AuditRecord = {
      id: newId,
      locationId: locId,
      locationName: locationName,
      locationType: locationType,
      address: address,
      authority: {
        name: authorityName,
        role: "Site Lead / Caretaker",
        phone: authorityPhone,
      },
      visitDate: visitDate,
      auditorName: "Arjun Krishnamurthy",
      organizationName: "GreenEarth Trust",
      proposedActivity: proposedActivity,
      suitabilityScore: suitability,
      status: statusVal,
      greenInfra:
        locationType === "institution" || locationType === "park"
          ? {
              openSpaceAvailable: openSpaceAvailable,
              openSpaceSqFt: openSpaceSqFt,
              plantationType: plantationType,
              plantCount: plantCount,
            }
          : undefined,
      wallPainting:
        locationType === "institution"
          ? {
              required: wallPaintingRequired,
              wallAreaSqFt: wallAreaSqFt,
              preferredTheme: preferredTheme,
            }
          : undefined,
      accessibility: {
        directionBoardsRating: directionBoardsRating,
        roadVisibilityRating: roadVisibilityRating,
        wheelchairAccessRating: wheelchairAccessRating,
        overallApproachability: overallApproachability,
      },
      resources:
        locationType === "old_age_home" || locationType === "orphanage" || locationType === "institution"
          ? resources
          : undefined,
      mealSponsorship:
        locationType === "old_age_home" || locationType === "orphanage" || locationType === "institution"
          ? {
              residentCount: residentCount,
              mealType: mealType,
              estimatedBudget: estimatedBudget,
              frequency: mealFrequency,
            }
          : undefined,
      beachWaste:
        locationType === "beach"
          ? {
              wasteAccumulationRating: wasteAccumulation,
              plasticWasteRating: plasticWaste,
              organicWasteRating: organicWaste,
              overallCleanliness: overallCleanliness,
              segregatedBinsAvailable: segregatedBins,
              cleaningStaffPresent: cleaningStaff,
              nearbyFoodStalls: foodStalls,
              publicAwarenessBoards: awarenessBoards,
              frequentLitteringObserved: frequentLittering,
            }
          : undefined,
      betterRecommendation: {
        activity: recActivity,
        impactScore: Math.min(98, suitability + 12),
        reasoning: reasoningList,
        resourcesRequired: {
          volunteersCount: locationType === "beach" ? 25 : locationType === "institution" ? 30 : 15,
          estimatedDays: 1,
          estimatedHoursPerDay: 4,
          specificItems: itemsNeeded,
        },
      },
      notes: notes,
    };

    addAudit(newAuditRecord);
    router.push(`/recommendation?auditId=${newAuditRecord.id}`);
  };

  const handleSimulateAddPhoto = () => {
    const fakePhotoName = `audit_photo_${uploadedPhotos.length + 1}.jpg`;
    setUploadedPhotos((prev) => [...prev, fakePhotoName]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F2E8] text-[#2C241B]">
      <Navbar />

      <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-6">
        {/* Header Breadcrumb & Return to Dashboard */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="text-xs font-bold text-[#6B5E4F] hover:text-[#3E5B47] flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Return to Dashboard
            </Link>
          </div>
          <Badge variant="sage" className="text-[11px] font-bold px-3 py-1">
            Community Audit Wizard
          </Badge>
        </div>

        {/* Step Progress Bar (5 Steps) */}
        <div className="bg-[#FAF6EC] border border-[#E5DCB8] rounded-3xl p-6 shadow-warm space-y-4">
          <div className="flex items-center justify-between relative px-2 sm:px-6">
            {/* Connecting Line */}
            <div className="absolute top-4 left-8 right-8 h-1 bg-[#E5DCB8] z-0" />
            <div
              className="absolute top-4 left-8 h-1 bg-[#3E5B47] transition-all duration-300 z-0"
              style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
            />

            {/* Steps 1 to 5 */}
            {[
              { step: 1, label: "Location Type" },
              { step: 2, label: "Basic Details" },
              { step: 3, label: "Assessment" },
              { step: 4, label: "Review" },
              { step: 5, label: "Recommendation" },
            ].map(({ step, label }) => {
              const isPassed = currentStep >= step;
              const isCurrent = currentStep === step;
              return (
                <div key={step} className="flex flex-col items-center gap-1.5 z-10">
                  <button
                    type="button"
                    onClick={() => {
                      if (step < currentStep) setCurrentStep(step);
                    }}
                    disabled={step > currentStep}
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-sm ${
                      isCurrent
                        ? "bg-[#3E5B47] text-white ring-4 ring-[#E8EEDC]"
                        : isPassed
                        ? "bg-[#3E5B47] text-white cursor-pointer hover:bg-[#2F4737]"
                        : "bg-[#FAF6EC] text-[#8E8170] border border-[#E5DCB8]"
                    }`}
                  >
                    {step}
                  </button>
                  <span
                    className={`text-[11px] font-bold text-center hidden sm:block ${
                      isCurrent ? "text-[#3E5B47]" : isPassed ? "text-[#2C241B]" : "text-[#8E8170]"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 1: SELECT LOCATION TYPE */}
        {currentStep === 1 && (
          <div className="bg-[#FAF6EC] border border-[#E5DCB8] rounded-3xl p-6 shadow-warm space-y-6 animate-in fade-in duration-200">
            <div>
              <h2 className="font-poppins text-xl font-bold text-[#2C241B]">Step 1: Select Location Type</h2>
              <p className="text-xs text-[#6B5E4F] mt-1">
                Choose the type of community site you are auditing to customize the audit checklist.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  type: "institution",
                  label: "Institution / School / Rehab Centre",
                  desc: "Schools, colleges, or rehabilitation centres",
                },
                {
                  type: "old_age_home",
                  label: "Old Age Home",
                  desc: "Senior care home and elderly facilities",
                },
                {
                  type: "orphanage",
                  label: "Orphanage",
                  desc: "Children's home & shelter facilities",
                },
                {
                  type: "beach",
                  label: "Beach",
                  desc: "Coastal shoreline, public beaches & coastal areas",
                },
                {
                  type: "park",
                  label: "Public Park / Open Space",
                  desc: "Urban parks, green belts & open grounds",
                },
              ].map((loc) => {
                const isSelected = locationType === loc.type;
                return (
                  <button
                    key={loc.type}
                    type="button"
                    onClick={() => handleLocationTypeChange(loc.type as LocationType)}
                    className={`p-4 rounded-3xl border text-center transition-all flex flex-col items-center gap-3 cursor-pointer ${
                      isSelected
                        ? "bg-[#E8EEDC] border-2 border-[#3E5B47] shadow-warm ring-2 ring-[#3E5B47]/20"
                        : "bg-[#FAF6EC] border-[#E5DCB8] hover:border-[#DFA84B] hover:bg-[#F5EED8]/40"
                    }`}
                  >
                    {/* Scene Thumbnail */}
                    <div className="w-full h-28 rounded-2xl overflow-hidden border border-[#E5DCB8] bg-white">
                      <LocationIllustration type={loc.type} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-poppins font-bold text-sm text-[#2C241B]">{loc.label}</h4>
                      <p className="text-[11px] text-[#6B5E4F] mt-1 leading-snug">{loc.desc}</p>
                    </div>
                    {isSelected ? (
                      <Badge variant="sage" className="text-[10px] font-bold">
                        Selected ✓
                      </Badge>
                    ) : (
                      <span className="text-[11px] text-[#8E8170] font-semibold">Select</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: BASIC DETAILS */}
        {currentStep === 2 && (
          <div className="bg-[#FAF6EC] border border-[#E5DCB8] rounded-3xl p-6 shadow-warm space-y-6 animate-in fade-in duration-200">
            <div>
              <h2 className="font-poppins text-xl font-bold text-[#2C241B]">Step 2: Basic Details</h2>
              <p className="text-xs text-[#6B5E4F] mt-1">
                Enter primary location identification, contact authority, and audit observations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#7D5335] mb-1">Location Name *</label>
                <input
                  type="text"
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  placeholder="e.g. Govt. Secondary School"
                  className="w-full bg-[#F6F2E8] border border-[#E5DCB8] rounded-2xl px-4 py-2.5 text-xs font-bold text-[#2C241B] focus:outline-none focus:border-[#3E5B47]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#7D5335] mb-1">Address / Landmark *</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, City, Pincode"
                  className="w-full bg-[#F6F2E8] border border-[#E5DCB8] rounded-2xl px-4 py-2.5 text-xs font-bold text-[#2C241B] focus:outline-none focus:border-[#3E5B47]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#7D5335] mb-1">Authority / Contact Person *</label>
                <input
                  type="text"
                  value={authorityName}
                  onChange={(e) => setAuthorityName(e.target.value)}
                  placeholder="Contact person full name"
                  className="w-full bg-[#F6F2E8] border border-[#E5DCB8] rounded-2xl px-4 py-2.5 text-xs font-bold text-[#2C241B] focus:outline-none focus:border-[#3E5B47]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#7D5335] mb-1">Contact Number *</label>
                <input
                  type="text"
                  value={authorityPhone}
                  onChange={(e) => setAuthorityPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#F6F2E8] border border-[#E5DCB8] rounded-2xl px-4 py-2.5 text-xs font-bold text-[#2C241B] focus:outline-none focus:border-[#3E5B47]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#7D5335] mb-1">Visit Date *</label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full bg-[#F6F2E8] border border-[#E5DCB8] rounded-2xl px-4 py-2.5 text-xs font-bold text-[#2C241B] focus:outline-none focus:border-[#3E5B47]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#7D5335] mb-1">Proposed Activity</label>
                <input
                  type="text"
                  value={proposedActivity}
                  onChange={(e) => setProposedActivity(e.target.value)}
                  placeholder="e.g. Tree Plantation Drive"
                  className="w-full bg-[#F6F2E8] border border-[#E5DCB8] rounded-2xl px-4 py-2.5 text-xs font-bold text-[#2C241B] focus:outline-none focus:border-[#3E5B47]"
                />
              </div>
            </div>

            {/* Photos & Voice Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5DCB8]">
              {/* Upload Photos */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#7D5335]">Upload Site Photos</label>
                <div className="p-4 rounded-2xl border-2 border-dashed border-[#E5DCB8] bg-[#F6F2E8] flex flex-col items-center justify-center text-center space-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#E8EEDC] flex items-center justify-center text-[#3E5B47]">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={handleSimulateAddPhoto}
                      className="text-xs font-bold text-[#3E5B47] hover:underline cursor-pointer"
                    >
                      Click to upload photos
                    </button>
                    <p className="text-[10px] text-[#8E8170]">PNG, JPG up to 10MB</p>
                  </div>
                </div>

                {uploadedPhotos.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {uploadedPhotos.map((photo, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#E8EEDC] border border-[#3E5B47]/30 text-[11px] font-bold text-[#3E5B47]"
                      >
                        <ImageIcon className="w-3.5 h-3.5" /> {photo}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Voice Notes & Additional Observations */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-[#7D5335]">Voice Notes & Observations</label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsRecordingAudio(!isRecordingAudio);
                      if (!isRecordingAudio) setVoiceNoteRecorded(true);
                    }}
                    className={`flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-xl transition-colors ${
                      isRecordingAudio
                        ? "bg-[#D76B4D] text-white animate-pulse"
                        : "bg-[#E8EEDC] text-[#3E5B47] hover:bg-[#3E5B47] hover:text-white"
                    }`}
                  >
                    <Mic className="w-3 h-3" />
                    {isRecordingAudio ? "Recording..." : "Record Voice Note"}
                  </button>
                </div>

                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record or type any specific ground observations, accessibility notes, or requests..."
                  className="w-full bg-[#F6F2E8] border border-[#E5DCB8] rounded-2xl p-3 text-xs font-medium text-[#2C241B] focus:outline-none focus:border-[#3E5B47]"
                />

                {voiceNoteRecorded && (
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-[#E8EEDC] text-[11px] text-[#3E5B47] font-bold">
                    <Mic className="w-3.5 h-3.5 shrink-0" /> Voice observation recorded (0:45)
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: COMMUNITY ASSESSMENT */}
        {currentStep === 3 && (
          <div className="bg-[#FAF6EC] border border-[#E5DCB8] rounded-3xl p-6 shadow-warm space-y-6 animate-in fade-in duration-200">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-poppins text-xl font-bold text-[#2C241B]">Step 3: Community Assessment</h2>
                <Badge variant="mustard" className="text-[10px] font-bold uppercase">
                  {locationType.replace(/_/g, " ")} Checklist
                </Badge>
              </div>
              <p className="text-xs text-[#6B5E4F] mt-1">
                Assessment fields dynamically tailored for <strong>{locationType.replace(/_/g, " ")}</strong>.
              </p>
            </div>

            {/* DYNAMIC FORMS BY LOCATION TYPE */}

            {/* 1. INSTITUTION or PARK: Green Infrastructure */}
            {(locationType === "institution" || locationType === "park") && (
              <div className="p-4 rounded-2xl bg-[#F6F2E8] border border-[#E5DCB8] space-y-4">
                <div className="flex items-center gap-2">
                  <Trees className="w-4 h-4 text-[#3E5B47]" />
                  <h3 className="font-poppins font-bold text-sm text-[#2C241B]">Green Infrastructure</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-[#7D5335] mb-1.5">Open Space Available?</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setOpenSpaceAvailable(true)}
                        className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                          openSpaceAvailable
                            ? "bg-[#3E5B47] text-white shadow-sm"
                            : "bg-[#FAF6EC] text-[#6B5E4F] border border-[#E5DCB8]"
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenSpaceAvailable(false)}
                        className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                          !openSpaceAvailable
                            ? "bg-[#D76B4D] text-white shadow-sm"
                            : "bg-[#FAF6EC] text-[#6B5E4F] border border-[#E5DCB8]"
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  {openSpaceAvailable && (
                    <div>
                      <label className="block font-bold text-[#7D5335] mb-1">
                        Approximate Area: <span className="text-[#3E5B47]">{openSpaceSqFt} sq.ft</span>
                      </label>
                      <input
                        type="range"
                        min="100"
                        max="5000"
                        step="50"
                        value={openSpaceSqFt}
                        onChange={(e) => setOpenSpaceSqFt(Number(e.target.value))}
                        className="w-full accent-[#3E5B47]"
                      />
                    </div>
                  )}

                  <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#7D5335] mb-1.5">Plantation Requirement</label>
                      <select
                        value={plantationType}
                        onChange={(e) => setPlantationType(e.target.value as any)}
                        className="w-full bg-[#FAF6EC] border border-[#E5DCB8] rounded-xl px-3 py-2 text-xs font-bold text-[#2C241B]"
                      >
                        <option value="trees">Trees (Shade / Native)</option>
                        <option value="flowers">Flower Plants / Shrubs</option>
                        <option value="medicinal">Medicinal / Herbal Plants</option>
                        <option value="ai_choice">AI Choice (Auto-Determine)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-[#7D5335] mb-1">
                        Estimated Sapling Count: <span className="text-[#3E5B47]">{plantCount} plants</span>
                      </label>
                      <input
                        type="number"
                        min="5"
                        max="500"
                        value={plantCount}
                        onChange={(e) => setPlantCount(Number(e.target.value))}
                        className="w-full bg-[#FAF6EC] border border-[#E5DCB8] rounded-xl px-3 py-2 text-xs font-bold text-[#2C241B]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. INSTITUTION: Wall Painting */}
            {locationType === "institution" && (
              <div className="p-4 rounded-2xl bg-[#F6F2E8] border border-[#E5DCB8] space-y-4">
                <div className="flex items-center gap-2">
                  <PenTool className="w-4 h-4 text-[#DFA84B]" />
                  <h3 className="font-poppins font-bold text-sm text-[#2C241B]">Wall Painting / Murals</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-[#7D5335] mb-1.5">Wall Mural Required?</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setWallPaintingRequired(true)}
                        className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                          wallPaintingRequired
                            ? "bg-[#3E5B47] text-white shadow-sm"
                            : "bg-[#FAF6EC] text-[#6B5E4F] border border-[#E5DCB8]"
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setWallPaintingRequired(false)}
                        className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                          !wallPaintingRequired
                            ? "bg-[#D76B4D] text-white shadow-sm"
                            : "bg-[#FAF6EC] text-[#6B5E4F] border border-[#E5DCB8]"
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  {wallPaintingRequired && (
                    <>
                      <div>
                        <label className="block font-bold text-[#7D5335] mb-1">
                          Approx. Wall Area: <span className="text-[#3E5B47]">{wallAreaSqFt} sq.ft</span>
                        </label>
                        <input
                          type="range"
                          min="100"
                          max="2000"
                          step="20"
                          value={wallAreaSqFt}
                          onChange={(e) => setWallAreaSqFt(Number(e.target.value))}
                          className="w-full accent-[#3E5B47]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-[#7D5335] mb-1.5">Preferred Theme</label>
                        <select
                          value={preferredTheme}
                          onChange={(e) => setPreferredTheme(e.target.value as any)}
                          className="w-full bg-[#FAF6EC] border border-[#E5DCB8] rounded-xl px-3 py-2 text-xs font-bold text-[#2C241B]"
                        >
                          <option value="awareness">Awareness & Hygiene</option>
                          <option value="nature">Nature & Environment</option>
                          <option value="education">Education & Science</option>
                          <option value="motivation">Inspirational & Sports</option>
                          <option value="ai_choice">AI Choice (Auto-Determine)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-[#7D5335] mb-1.5">Wall Photos</label>
                        <button
                          type="button"
                          onClick={() => setWallPhotos((prev) => [...prev, `wall_photo_${prev.length + 1}.jpg`])}
                          className="px-3 py-2 bg-[#E8EEDC] text-[#3E5B47] border border-[#3E5B47]/30 rounded-xl font-bold text-xs hover:bg-[#3E5B47] hover:text-white transition-colors"
                        >
                          + Add Wall Photo ({wallPhotos.length})
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* 3. BEACH: Waste Assessment Sliders & Checkboxes */}
            {locationType === "beach" && (
              <div className="space-y-4">
                {/* Waste Sliders */}
                <div className="p-4 rounded-2xl bg-[#F6F2E8] border border-[#E5DCB8] space-y-4">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#D76B4D]" />
                    <h3 className="font-poppins font-bold text-sm text-[#2C241B]">
                      Waste Assessment Sliders (1 = Low, 5 = Severe)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <div className="flex justify-between font-bold text-[#7D5335] mb-1">
                        <span>Waste Accumulation:</span>
                        <span className="text-[#D76B4D]">{wasteAccumulation} / 5</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={wasteAccumulation}
                        onChange={(e) => setWasteAccumulation(Number(e.target.value))}
                        className="w-full accent-[#D76B4D]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-[#7D5335] mb-1">
                        <span>Plastic Waste:</span>
                        <span className="text-[#D76B4D]">{plasticWaste} / 5</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={plasticWaste}
                        onChange={(e) => setPlasticWaste(Number(e.target.value))}
                        className="w-full accent-[#D76B4D]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-[#7D5335] mb-1">
                        <span>Organic Waste:</span>
                        <span className="text-[#D76B4D]">{organicWaste} / 5</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={organicWaste}
                        onChange={(e) => setOrganicWaste(Number(e.target.value))}
                        className="w-full accent-[#D76B4D]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-[#7D5335] mb-1">
                        <span>Overall Cleanliness:</span>
                        <span className="text-[#3E5B47]">{overallCleanliness} / 5</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={overallCleanliness}
                        onChange={(e) => setOverallCleanliness(Number(e.target.value))}
                        className="w-full accent-[#3E5B47]"
                      />
                    </div>
                  </div>
                </div>

                {/* Facilities & Observations Checkboxes */}
                <div className="p-4 rounded-2xl bg-[#F6F2E8] border border-[#E5DCB8] space-y-3">
                  <h3 className="font-poppins font-bold text-sm text-[#2C241B]">Beach Facilities & Observations</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      { label: "Segregated bins available", state: segregatedBins, set: setSegregatedBins },
                      { label: "Cleaning staff present", state: cleaningStaff, set: setCleaningStaff },
                      { label: "Nearby food stalls present", state: foodStalls, set: setFoodStalls },
                      { label: "Public awareness boards present", state: awarenessBoards, set: setAwarenessBoards },
                      { label: "Frequent littering observed", state: frequentLittering, set: setFrequentLittering },
                    ].map((item, i) => (
                      <label
                        key={i}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF6EC] border border-[#E5DCB8] cursor-pointer hover:border-[#3E5B47]"
                      >
                        <input
                          type="checkbox"
                          checked={item.state}
                          onChange={(e) => item.set(e.target.checked)}
                          className="w-4 h-4 rounded text-[#3E5B47] accent-[#3E5B47]"
                        />
                        <span className="font-bold text-[#2C241B]">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 4. ACCESSIBILITY SLIDERS (For Institution, Old Age Home, Orphanage, Park) */}
            {locationType !== "beach" && (
              <div className="p-4 rounded-2xl bg-[#F6F2E8] border border-[#E5DCB8] space-y-4">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#3E5B47]" />
                  <h3 className="font-poppins font-bold text-sm text-[#2C241B]">
                    Accessibility & Approachability (1 = Poor, 5 = Excellent)
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="flex justify-between font-bold text-[#7D5335] mb-1">
                      <span>Direction Boards Rating:</span>
                      <span className="text-[#3E5B47]">{directionBoardsRating} / 5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={directionBoardsRating}
                      onChange={(e) => setDirectionBoardsRating(Number(e.target.value))}
                      className="w-full accent-[#3E5B47]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-[#7D5335] mb-1">
                      <span>Road Visibility Rating:</span>
                      <span className="text-[#3E5B47]">{roadVisibilityRating} / 5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={roadVisibilityRating}
                      onChange={(e) => setRoadVisibilityRating(Number(e.target.value))}
                      className="w-full accent-[#3E5B47]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-[#7D5335] mb-1">
                      <span>Wheelchair Accessibility:</span>
                      <span className="text-[#3E5B47]">{wheelchairAccessRating} / 5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={wheelchairAccessRating}
                      onChange={(e) => setWheelchairAccessRating(Number(e.target.value))}
                      className="w-full accent-[#3E5B47]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-[#7D5335] mb-1">
                      <span>Overall Approachability:</span>
                      <span className="text-[#3E5B47]">{overallApproachability} / 5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={overallApproachability}
                      onChange={(e) => setOverallApproachability(Number(e.target.value))}
                      className="w-full accent-[#3E5B47]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 5. RESOURCE REQUIREMENTS (Category Cards with Multi-Select Checkboxes) */}
            {(locationType === "old_age_home" || locationType === "orphanage" || locationType === "institution") && (
              <div className="p-4 rounded-2xl bg-[#F6F2E8] border border-[#E5DCB8] space-y-4">
                <h3 className="font-poppins font-bold text-sm text-[#2C241B]">
                  Resource Requirements (Select required items)
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  {locationType === "old_age_home" && (
                    <>
                      {[
                        { key: "clothes", label: "Clothes", icon: Shirt },
                        { key: "blankets", label: "Blankets", icon: Bed },
                        { key: "wheelchair", label: "Wheelchair", icon: Heart },
                        { key: "walker", label: "Walker", icon: Heart },
                        { key: "cane", label: "Cane / Stick", icon: Heart },
                        { key: "adultDiapers", label: "Adult Diapers", icon: Heart },
                        { key: "mattressBedding", label: "Mattress / Bedding", icon: Bed },
                      ].map((item) => {
                        const isChecked = !!resources[item.key as keyof ResourceRequirements];
                        const IconComp = item.icon;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => toggleResource(item.key as any)}
                            className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 text-center transition-all cursor-pointer ${
                              isChecked
                                ? "bg-[#E8EEDC] border-[#3E5B47] font-bold text-[#3E5B47] shadow-sm"
                                : "bg-[#FAF6EC] border-[#E5DCB8] text-[#6B5E4F] hover:border-[#DFA84B]"
                            }`}
                          >
                            <IconComp className="w-4 h-4" />
                            <span>{item.label}</span>
                            {isChecked && <span className="text-[10px]">✓</span>}
                          </button>
                        );
                      })}
                    </>
                  )}

                  {locationType === "orphanage" && (
                    <>
                      {[
                        { key: "clothes", label: "Clothes", icon: Shirt },
                        { key: "blankets", label: "Blankets", icon: Bed },
                        { key: "toys", label: "Toys & Games", icon: Smile },
                        { key: "stationery", label: "Stationery", icon: PenTool },
                        { key: "notebooks", label: "Notebooks", icon: BookOpen },
                      ].map((item) => {
                        const isChecked = !!resources[item.key as keyof ResourceRequirements];
                        const IconComp = item.icon;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => toggleResource(item.key as any)}
                            className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 text-center transition-all cursor-pointer ${
                              isChecked
                                ? "bg-[#E8EEDC] border-[#3E5B47] font-bold text-[#3E5B47] shadow-sm"
                                : "bg-[#FAF6EC] border-[#E5DCB8] text-[#6B5E4F] hover:border-[#DFA84B]"
                            }`}
                          >
                            <IconComp className="w-4 h-4" />
                            <span>{item.label}</span>
                            {isChecked && <span className="text-[10px]">✓</span>}
                          </button>
                        );
                      })}
                    </>
                  )}

                  {locationType === "institution" && (
                    <>
                      {[
                        { key: "notebooks", label: "Notebooks", icon: BookOpen },
                        { key: "stationery", label: "Stationery Kits", icon: PenTool },
                      ].map((item) => {
                        const isChecked = !!resources[item.key as keyof ResourceRequirements];
                        const IconComp = item.icon;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => toggleResource(item.key as any)}
                            className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 text-center transition-all cursor-pointer ${
                              isChecked
                                ? "bg-[#E8EEDC] border-[#3E5B47] font-bold text-[#3E5B47] shadow-sm"
                                : "bg-[#FAF6EC] border-[#E5DCB8] text-[#6B5E4F] hover:border-[#DFA84B]"
                            }`}
                          >
                            <IconComp className="w-4 h-4" />
                            <span>{item.label}</span>
                            {isChecked && <span className="text-[10px]">✓</span>}
                          </button>
                        );
                      })}
                    </>
                  )}
                </div>
              </div>
            )}

            {/* 6. MEAL SPONSORSHIP */}
            {(locationType === "old_age_home" || locationType === "orphanage" || locationType === "institution") && (
              <div className="p-4 rounded-2xl bg-[#F6F2E8] border border-[#E5DCB8] space-y-4">
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#D97706]" />
                  <h3 className="font-poppins font-bold text-sm text-[#2C241B]">Meal Sponsorship Details</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-[#7D5335] mb-1">Number of Residents / Beneficiaries</label>
                    <input
                      type="number"
                      value={residentCount}
                      onChange={(e) => setResidentCount(Number(e.target.value))}
                      className="w-full bg-[#FAF6EC] border border-[#E5DCB8] rounded-xl px-3 py-2 text-xs font-bold text-[#2C241B]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#7D5335] mb-1">Meal Type</label>
                    <div className="flex gap-1.5">
                      {[
                        { id: "breakfast", label: "Breakfast" },
                        { id: "lunch", label: "Lunch" },
                        { id: "dinner", label: "Dinner" },
                        { id: "all", label: "All" },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMealType(m.id as any)}
                          className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                            mealType === m.id
                              ? "bg-[#D97706] text-white shadow-sm"
                              : "bg-[#FAF6EC] text-[#6B5E4F] border border-[#E5DCB8]"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-[#7D5335] mb-1">Estimated Budget (₹)</label>
                    <input
                      type="number"
                      value={estimatedBudget}
                      onChange={(e) => setEstimatedBudget(Number(e.target.value))}
                      className="w-full bg-[#FAF6EC] border border-[#E5DCB8] rounded-xl px-3 py-2 text-xs font-bold text-[#2C241B]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#7D5335] mb-1">Frequency</label>
                    <div className="flex gap-1.5">
                      {[
                        { id: "one_time", label: "One-Time" },
                        { id: "weekly", label: "Weekly" },
                        { id: "monthly", label: "Monthly" },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setMealFrequency(f.id as any)}
                          className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                            mealFrequency === f.id
                              ? "bg-[#3E5B47] text-white shadow-sm"
                              : "bg-[#FAF6EC] text-[#6B5E4F] border border-[#E5DCB8]"
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: REVIEW ASSESSMENT */}
        {currentStep === 4 && (
          <div className="bg-[#FAF6EC] border border-[#E5DCB8] rounded-3xl p-6 shadow-warm space-y-5 animate-in fade-in duration-200">
            <div>
              <h2 className="font-poppins text-xl font-bold text-[#2C241B]">Step 4: Review Assessment</h2>
              <p className="text-xs text-[#6B5E4F] mt-1">
                Verify all information collected during Steps 1–3 before proceeding to recommendation generation.
              </p>
            </div>

            {/* Expandable Summary Cards */}

            {/* Card 1: Location & Basic Details */}
            <div className="border border-[#E5DCB8] rounded-2xl overflow-hidden bg-[#F6F2E8]">
              <button
                type="button"
                onClick={() => toggleReviewSection("basicDetails")}
                className="w-full p-4 flex items-center justify-between font-poppins font-bold text-sm text-[#2C241B] bg-[#FAF6EC] border-b border-[#E5DCB8] text-left hover:bg-[#F5EED8]/50"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#3E5B47]" />
                  <span>1. Location & Basic Details</span>
                </div>
                {reviewOpenSections.basicDetails ? (
                  <ChevronUp className="w-4 h-4 text-[#8E8170]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#8E8170]" />
                )}
              </button>

              {reviewOpenSections.basicDetails && (
                <div className="p-4 space-y-2 text-xs text-[#2C241B]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="text-[#7D5335] font-bold">Location Name:</span>{" "}
                      <span className="font-bold">{locationName}</span>
                    </div>
                    <div>
                      <span className="text-[#7D5335] font-bold">Type:</span>{" "}
                      <Badge variant="sage" className="capitalize text-[10px]">
                        {locationType.replace(/_/g, " ")}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-[#7D5335] font-bold">Address:</span> {address}
                    </div>
                    <div>
                      <span className="text-[#7D5335] font-bold">Contact Person:</span> {authorityName} ({authorityPhone})
                    </div>
                    <div>
                      <span className="text-[#7D5335] font-bold">Visit Date:</span> {visitDate}
                    </div>
                    <div>
                      <span className="text-[#7D5335] font-bold">Proposed Activity:</span> {proposedActivity}
                    </div>
                  </div>

                  {notes && (
                    <div className="pt-2 border-t border-[#E5DCB8]">
                      <span className="text-[#7D5335] font-bold">Voice Notes / Observations:</span>
                      <p className="mt-0.5 text-[#6B5E4F] italic bg-[#FAF6EC] p-2 rounded-xl">{notes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Card 2: Community Assessment */}
            <div className="border border-[#E5DCB8] rounded-2xl overflow-hidden bg-[#F6F2E8]">
              <button
                type="button"
                onClick={() => toggleReviewSection("assessment")}
                className="w-full p-4 flex items-center justify-between font-poppins font-bold text-sm text-[#2C241B] bg-[#FAF6EC] border-b border-[#E5DCB8] text-left hover:bg-[#F5EED8]/50"
              >
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#3E5B47]" />
                  <span>2. Assessment Details</span>
                </div>
                {reviewOpenSections.assessment ? (
                  <ChevronUp className="w-4 h-4 text-[#8E8170]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#8E8170]" />
                )}
              </button>

              {reviewOpenSections.assessment && (
                <div className="p-4 space-y-3 text-xs text-[#2C241B]">
                  {/* Institution / Park */}
                  {(locationType === "institution" || locationType === "park") && (
                    <div className="space-y-1">
                      <p className="font-bold text-[#7D5335]">Green Infrastructure:</p>
                      <p>
                        Open Space: {openSpaceAvailable ? `${openSpaceSqFt} sq.ft available` : "No open space"}
                      </p>
                      <p>
                        Plantation: {plantationType.replace(/_/g, " ")} ({plantCount} plants)
                      </p>
                    </div>
                  )}

                  {/* Institution Wall Painting */}
                  {locationType === "institution" && wallPaintingRequired && (
                    <div className="space-y-1 pt-2 border-t border-[#E5DCB8]">
                      <p className="font-bold text-[#7D5335]">Wall Mural:</p>
                      <p>
                        Required ({wallAreaSqFt} sq.ft area) — Theme: {preferredTheme.replace(/_/g, " ")}
                      </p>
                    </div>
                  )}

                  {/* Beach */}
                  {locationType === "beach" && (
                    <div className="space-y-2">
                      <p className="font-bold text-[#7D5335]">Waste Assessment Ratings:</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-bold">
                        <div className="bg-[#FAF6EC] p-2 rounded-xl">Accumulation: {wasteAccumulation}/5</div>
                        <div className="bg-[#FAF6EC] p-2 rounded-xl">Plastic Waste: {plasticWaste}/5</div>
                        <div className="bg-[#FAF6EC] p-2 rounded-xl">Organic Waste: {organicWaste}/5</div>
                        <div className="bg-[#FAF6EC] p-2 rounded-xl">Cleanliness: {overallCleanliness}/5</div>
                      </div>
                      <p className="font-bold text-[#7D5335] pt-1">Observations:</p>
                      <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[#6B5E4F]">
                        <li>Segregated Bins: {segregatedBins ? "Available" : "Not available"}</li>
                        <li>Cleaning Staff: {cleaningStaff ? "Present" : "Absent"}</li>
                        <li>Nearby Food Stalls: {foodStalls ? "Present" : "None"}</li>
                        <li>Public Awareness Boards: {awarenessBoards ? "Present" : "Missing"}</li>
                      </ul>
                    </div>
                  )}

                  {/* Accessibility */}
                  {locationType !== "beach" && (
                    <div className="pt-2 border-t border-[#E5DCB8]">
                      <p className="font-bold text-[#7D5335] mb-1">Accessibility Ratings (1–5):</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-bold">
                        <div className="bg-[#FAF6EC] p-2 rounded-xl">Direction Boards: {directionBoardsRating}/5</div>
                        <div className="bg-[#FAF6EC] p-2 rounded-xl">Road Visibility: {roadVisibilityRating}/5</div>
                        <div className="bg-[#FAF6EC] p-2 rounded-xl">Wheelchair Access: {wheelchairAccessRating}/5</div>
                        <div className="bg-[#FAF6EC] p-2 rounded-xl">Approachability: {overallApproachability}/5</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Card 3: Resource Requirements & Meal Sponsorship */}
            {(locationType === "old_age_home" || locationType === "orphanage" || locationType === "institution") && (
              <div className="border border-[#E5DCB8] rounded-2xl overflow-hidden bg-[#F6F2E8]">
                <button
                  type="button"
                  onClick={() => toggleReviewSection("resources")}
                  className="w-full p-4 flex items-center justify-between font-poppins font-bold text-sm text-[#2C241B] bg-[#FAF6EC] border-b border-[#E5DCB8] text-left hover:bg-[#F5EED8]/50"
                >
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-[#3E5B47]" />
                    <span>3. Resources & Meal Sponsorship</span>
                  </div>
                  {reviewOpenSections.resources ? (
                    <ChevronUp className="w-4 h-4 text-[#8E8170]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#8E8170]" />
                  )}
                </button>

                {reviewOpenSections.resources && (
                  <div className="p-4 space-y-3 text-xs text-[#2C241B]">
                    <div>
                      <p className="font-bold text-[#7D5335] mb-1">Selected Material Needs:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(resources)
                          .filter(([_, val]) => val)
                          .map(([key]) => (
                            <Badge key={key} variant="sage" className="capitalize text-[10px]">
                              {key.replace(/([A-Z])/g, " $1")}
                            </Badge>
                          ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#E5DCB8] space-y-1">
                      <p className="font-bold text-[#7D5335]">Meal Sponsorship:</p>
                      <p>
                        {residentCount} residents • {mealType} • ₹{estimatedBudget} estimated ({mealFrequency.replace("_", "-")})
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* STEP 5: GENERATE RECOMMENDATION */}
        {currentStep === 5 && (
          <div className="bg-[#FAF6EC] border border-[#E5DCB8] rounded-3xl p-6 shadow-warm space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-3 py-4">
              <div className="w-16 h-16 rounded-full bg-[#E8EEDC] border-2 border-[#3E5B47] mx-auto flex items-center justify-center text-[#3E5B47]">
                <Sparkles className="w-8 h-8 text-[#3E5B47]" />
              </div>
              <Badge variant="mustard" className="text-[11px] font-bold">
                Step 5: AI Recommendation Engine
              </Badge>
              <h2 className="font-poppins text-2xl font-bold text-[#2C241B]">
                Ready to Analyze Ground Readiness
              </h2>
              <p className="text-xs text-[#6B5E4F] max-w-md mx-auto leading-relaxed">
                All field audit data for <strong>{locationName}</strong> has been collected. Click below to generate the comprehensive AI Recommendation report.
              </p>

              <div className="p-4 rounded-2xl bg-[#E8EEDC] border border-[#3E5B47]/30 text-left max-w-lg mx-auto space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#3E5B47]">
                  <CheckCircle2 className="w-4 h-4" /> Audit Verification Checklist Complete
                </div>
                <div className="text-[#6B5E4F] space-y-1">
                  <p>• Location: <strong>{locationName}</strong> ({locationType.replace(/_/g, " ")})</p>
                  <p>• Contact Authority: {authorityName} ({authorityPhone})</p>
                  <p>• Proposed Activity: {proposedActivity}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleSubmitAudit}
                className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-[#3E5B47] hover:bg-[#2F4737] text-white text-sm font-bold shadow-warm transition-all transform hover:scale-[1.02] cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-[#F5EED8]" /> Generate Recommendation
              </button>
            </div>
          </div>
        )}

        {/* Wizard Footer Controls (Step Navigation) */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-2xl border border-[#E5DCB8] bg-[#FAF6EC] text-xs font-bold text-[#6B5E4F] hover:bg-[#F6F2E8] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Back
          </button>

          <span className="text-xs font-bold text-[#8E8170]">
            Step {currentStep} of 5
          </span>

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-2xl bg-[#3E5B47] hover:bg-[#2F4737] text-white text-xs font-bold shadow-warm transition-colors cursor-pointer"
            >
              Next Step →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitAudit}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-2xl bg-[#3E5B47] hover:bg-[#2F4737] text-white text-xs font-bold shadow-warm transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#F5EED8]" /> Generate Recommendation
            </button>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
