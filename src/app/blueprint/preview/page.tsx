import Link from "next/link";
import { BlueprintPreview } from "@/components/BlueprintPreview";

type PageProps = {
  searchParams: Promise<{ name?: string }>;
};

export default async function BlueprintPreviewPage({ searchParams }: PageProps) {
  const { name } = await searchParams;

  return (
    <main className="min-h-screen bg-white">
      <div className="border-b border-neutral-200 bg-black px-4 py-3 text-center text-sm text-white">
        <Link href="/" className="hover:text-brand-yellow">
          ← Back to Garage2AFH
        </Link>
      </div>
      <BlueprintPreview recipientName={name?.trim() || undefined} />
    </main>
  );
}
