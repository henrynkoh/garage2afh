"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { submitLead } from "@/app/actions/submit-lead";
import type { LeadSubmissionResult } from "@/lib/types";

const PROPERTY_TYPES = [
  { value: "garage-conversion", label: "Garage Conversion" },
  { value: "single-family", label: "Single-Family Home" },
  { value: "multi-unit", label: "Multi-Unit Property" },
  { value: "existing-afh", label: "Existing AFH" },
  { value: "investment-property", label: "Investment Property" },
] as const;

const REVENUE_GOALS = [
  { value: "under-5k", label: "Under $5,000/mo" },
  { value: "5k-10k", label: "$5,000 – $10,000/mo" },
  { value: "10k-20k", label: "$10,000 – $20,000/mo" },
  { value: "20k-plus", label: "$20,000+/mo" },
] as const;

type LeadFormModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const initialState: LeadSubmissionResult = {
  success: false,
  message: "",
};

export function LeadFormModal({ isOpen, onClose }: LeadFormModalProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: LeadSubmissionResult, formData: FormData) =>
      submitLead(formData),
    initialState
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const redirectedRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      dialog.showModal();
      redirectedRef.current = false;
    } else {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (state.success && !redirectedRef.current) {
      redirectedRef.current = true;
      onClose();
      router.push(
        `/blueprint/preview?name=${encodeURIComponent(state.recipientName)}`
      );
    }
  }, [state, onClose, router]);

  function fieldError(name: string) {
    if (state.success) return undefined;
    return state.fieldErrors?.[name]?.[0];
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="w-full max-w-md rounded-lg border-2 border-black p-0 shadow-2xl backdrop:bg-black/60"
    >
      <div className="bg-brand-yellow px-6 py-4">
        <h2 className="text-xl font-bold text-black">Get Your Free Blueprint</h2>
        <p className="mt-1 text-sm text-neutral-800">
          Enter your details to preview the full guide, then download when ready.
        </p>
      </div>

      <form action={formAction} className="space-y-4 bg-white p-6 text-left">
        {state.message && !state.success && (
          <p className="rounded bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
            {state.message}
          </p>
        )}

        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
            placeholder="Your name"
          />
          {fieldError("name") && (
            <p className="mt-1 text-xs text-red-600">{fieldError("name")}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
            placeholder="you@example.com"
          />
          {fieldError("email") && (
            <p className="mt-1 text-xs text-red-600">{fieldError("email")}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-semibold">
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
            placeholder="(555) 555-5555"
          />
        </div>

        <div>
          <label htmlFor="propertyType" className="mb-1 block text-sm font-semibold">
            Property Type *
          </label>
          <select
            id="propertyType"
            name="propertyType"
            required
            defaultValue=""
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
          >
            <option value="" disabled>
              Select property type
            </option>
            {PROPERTY_TYPES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {fieldError("propertyType") && (
            <p className="mt-1 text-xs text-red-600">{fieldError("propertyType")}</p>
          )}
        </div>

        <div>
          <label htmlFor="monthlyRevenueGoal" className="mb-1 block text-sm font-semibold">
            Monthly Revenue Goal *
          </label>
          <select
            id="monthlyRevenueGoal"
            name="monthlyRevenueGoal"
            required
            defaultValue=""
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
          >
            <option value="" disabled>
              Select revenue goal
            </option>
            {REVENUE_GOALS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {fieldError("monthlyRevenueGoal") && (
            <p className="mt-1 text-xs text-red-600">
              {fieldError("monthlyRevenueGoal")}
            </p>
          )}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={isPending}
            className="flex-1 cursor-pointer rounded-none bg-brand-yellow py-3 text-sm font-bold text-black transition hover:bg-brand-yellow-dark disabled:opacity-60"
          >
            {isPending ? "Loading…" : "View Your Free Blueprint"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer px-4 py-3 text-sm text-neutral-600 hover:text-black"
          >
            Cancel
          </button>
        </div>
      </form>
    </dialog>
  );
}
