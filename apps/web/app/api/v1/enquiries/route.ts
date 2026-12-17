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
          "This form is in preview mode. Your enquiry was not sent. Please call or message our team on WhatsApp to request a quote.",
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
