import { NextResponse } from "next/server";
import { BUSINESS } from "@/config/business";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: BUSINESS.name,
    location: BUSINESS.address.shortDisplay,
    timestamp: new Date().toISOString(),
  });
}
