export type LocationType =
  | "institution"
  | "old_age_home"
  | "orphanage"
  | "beach"
  | "park";

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
}

export interface ResourceRequirements {
  clothes?: boolean;
  blankets?: boolean;
  wheelchair?: boolean;
  walker?: boolean;
  cane?: boolean;
  adultDiapers?: boolean;
  mattressBedding?: boolean;
  toys?: boolean;
  stationery?: boolean;
  notebooks?: boolean;
}

export interface GreenInfraAssessment {
  openSpaceAvailable: boolean;
  openSpaceSqFt?: number;
  plantationType?: "trees" | "flowers" | "medicinal" | "ai_choice";
  plantCount?: number;
}

export interface WallPaintingAssessment {
  required: boolean;
  wallAreaSqFt?: number;
  preferredTheme?: "awareness" | "nature" | "education" | "motivation" | "ai_choice";
}

export interface AccessibilityAssessment {
  directionBoardsRating: number; // 1-5
  roadVisibilityRating: number; // 1-5
  wheelchairAccessRating: number; // 1-5
  overallApproachability: number; // 1-5
}

export interface MealSponsorshipAssessment {
  residentCount?: number;
  mealType?: "breakfast" | "lunch" | "dinner" | "all";
  estimatedBudget?: number;
  frequency?: "one_time" | "weekly" | "monthly";
}

export interface BeachWasteAssessment {
  wasteAccumulationRating: number; // 1-5
  plasticWasteRating: number; // 1-5
  organicWasteRating: number; // 1-5
  overallCleanliness: number; // 1-5
  segregatedBinsAvailable: boolean;
  cleaningStaffPresent: boolean;
  nearbyFoodStalls: boolean;
  publicAwarenessBoards: boolean;
  frequentLitteringObserved: boolean;
}

export interface AuditRecord {
  id: string;
  locationId: string;
  locationName: string;
  locationType: LocationType;
  address: string;
  authority: ContactPerson;
  visitDate: string;
  auditorName: string;
  organizationName: string;
  
  greenInfra?: GreenInfraAssessment;
  wallPainting?: WallPaintingAssessment;
  accessibility?: AccessibilityAssessment;
  resources?: ResourceRequirements;
  mealSponsorship?: MealSponsorshipAssessment;
  beachWaste?: BeachWasteAssessment;
  
  proposedActivity: string;
  suitabilityScore: number; // percentage
  status: "recommended" | "warning" | "pending";
  
  betterRecommendation?: {
    activity: string;
    impactScore: number;
    reasoning: string[];
    resourcesRequired: {
      volunteersCount: number;
      estimatedDays: number;
      estimatedHoursPerDay: number;
      specificItems: string[];
    };
  };
  
  auditPhotos?: string[];
  notes?: string;
}

export interface NGOOrganization {
  id: string;
  name: string;
  type: "NGO" | "College NSS" | "NCC Unit" | "CSR Team" | "Volunteer Group";
  city: string;
  activeVolunteers: number;
  auditsCompleted: number;
}

export interface LocationRecord {
  id: string;
  name: string;
  type: string;
  address: string;
  activity: string;
  date: string;
  ngoId: string;
}
