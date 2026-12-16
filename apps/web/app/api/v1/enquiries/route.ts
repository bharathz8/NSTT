import { NextResponse } from "next/server";
import { createEnquirySchema, generateReferenceNumber } from "@ns-tours/shared";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Please check the submitted fields and try again.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 },
      );
    }

    const referenceNumber = generateReferenceNumber();
    return NextResponse.json(
      {
        referenceNumber,
        status: "NEW",
        createdAt: new Date().toISOString(),
        demoMode: true,
        message:
          "Thank you for your enquiry. Our team will review your requirements and contact you. (Frontend demo mode — connect backend API for database persistence.)",
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      {
        error: {
          code: "INVALID_REQUEST",
          message: "Unable to process enquiry payload.",
        },
      },
      { status: 400 },
    );
  }
}
