import Link from "next/link";
import { OwnerManagedGcGuide } from "@/components/OwnerManagedGcGuide";

export const metadata = {
  title: "Scenario A — Owner-Managed GC Guide | Garage2AFH",
  description:
    "How to register as a General Contractor in Washington State and run owner-managed garage-to-AFH conversions.",
};

export default function OwnerManagedPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="border-b border-neutral-200 bg-black px-4 py-3 text-center text-sm text-white">
        <Link href="/" className="hover:text-brand-yellow">
          ← Garage2AFH Home
        </Link>
        <span className="mx-2 text-neutral-500">|</span>
        <Link href="/blueprint/preview" className="hover:text-brand-yellow">
          Blueprint Preview
        </Link>
      </div>
      <OwnerManagedGcGuide />
    </main>
  );
}
