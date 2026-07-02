export type PropertyType =
  | "single-family"
  | "garage-conversion"
  | "multi-unit"
  | "existing-afh"
  | "investment-property";

export type LeadFormData = {
  name: string;
  email: string;
  propertyType: PropertyType;
  monthlyRevenueGoal: string;
  phone?: string;
};

export type LeadSubmissionResult =
  | { success: true; message: string; downloadUrl: string; recipientName: string }
  | { success: false; message: string; fieldErrors?: Record<string, string[]> };
