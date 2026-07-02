import { NextRequest, NextResponse } from "next/server";
import { generateBlueprintPdf } from "@/lib/generate-blueprint-pdf";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name") ?? undefined;

  try {
    const pdfBuffer = await generateBlueprintPdf({
      recipientName: name?.trim() || undefined,
    });

    const filename = "Garage2AFH-Systems-Blueprint.pdf";

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": pdfBuffer.length.toString(),
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[Blueprint PDF Error]", error);
    return NextResponse.json(
      { error: "Failed to generate blueprint PDF" },
      { status: 500 }
    );
  }
}
