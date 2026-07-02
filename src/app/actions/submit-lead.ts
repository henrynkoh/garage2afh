"use server";

import { z } from "zod";
import type { LeadSubmissionResult } from "@/lib/types";

const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  propertyType: z.enum([
    "single-family",
    "garage-conversion",
    "multi-unit",
    "existing-afh",
    "investment-property",
  ]),
  monthlyRevenueGoal: z.string().min(1, "Please select a revenue goal"),
  phone: z.string().optional(),
});

export async function submitLead(
  formData: FormData
): Promise<LeadSubmissionResult> {
  const parsed = leadSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    propertyType: formData.get("propertyType"),
    monthlyRevenueGoal: formData.get("monthlyRevenueGoal"),
    phone: formData.get("phone") || undefined,
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString() ?? "form";
      fieldErrors[key] = fieldErrors[key] ?? [];
      fieldErrors[key].push(issue.message);
    }
    return {
      success: false,
      message: "Please fix the errors below.",
      fieldErrors,
    };
  }

  const lead = parsed.data;

  console.log("[Garage2AFH Lead]", {
    ...lead,
    submittedAt: new Date().toISOString(),
  });

  const downloadUrl = `/api/blueprint/download?name=${encodeURIComponent(lead.name)}`;

  return {
    success: true,
    message: "Redirecting to your blueprint preview…",
    downloadUrl,
    recipientName: lead.name,
  };
}
