import { NextRequest, NextResponse } from "next/server";
import { createContactSubmission } from "@/lib/submissions";
import { sendMetaLead } from "@/lib/metaCapi";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const {
      fullName,
      email,
      countryCode,
      phone,
      purpose,
      budgetRange,
      source,
      attribution,
      eventId,
    } = body;

    if (!fullName || !email || !phone || !purpose || !source) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Get metadata
    const ipAddress =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";

    // Create submission
    const result = await createContactSubmission(
      {
        fullName,
        email,
        countryCode: countryCode || "+971",
        phone,
        purpose,
        budgetRange: budgetRange || "",
        source,
      },
      { ipAddress, userAgent, attribution },
    );

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    // Server-side Meta Lead (no-op until META_CAPI_TOKEN is set)
    await sendMetaLead({
      eventId: typeof eventId === "string" ? eventId.slice(0, 100) : undefined,
      email,
      phone: `${countryCode || "+971"}${phone}`,
      firstName: String(fullName).split(" ")[0],
      ip: ipAddress.split(",")[0].trim(),
      userAgent,
      pageUrl: attribution?.pageUrl || request.headers.get("referer") || undefined,
      fbp: request.cookies.get("_fbp")?.value,
      fbc: request.cookies.get("_fbc")?.value,
    });

    return NextResponse.json({
      success: true,
      message: "Form submitted successfully",
      submissionId: result.data?._id,
    });
  } catch (error) {
    console.error("Contact form submission error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
