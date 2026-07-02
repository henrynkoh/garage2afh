"use client";

import { triggerBlueprintDownload } from "@/lib/download-blueprint";

type BlueprintDownloadButtonProps = {
  downloadUrl: string;
  className?: string;
};

export function BlueprintDownloadButton({
  downloadUrl,
  className = "",
}: BlueprintDownloadButtonProps) {
  return (
    <button
      type="button"
      onClick={() => triggerBlueprintDownload(downloadUrl)}
      className={`mx-auto block w-full max-w-2xl cursor-pointer rounded-none border-none bg-brand-yellow px-6 py-5 text-center text-xl font-bold tracking-tight text-black shadow-sm transition hover:bg-brand-yellow-dark hover:shadow-md sm:text-2xl ${className}`}
    >
      Download Your Free Copy Now
    </button>
  );
}
