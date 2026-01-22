import { NextResponse } from "next/server";

// Placeholder for sync webhook endpoint
// Will be implemented in Sprint 3
export async function POST() {
  return NextResponse.json(
    { message: "Sync endpoint - to be implemented" },
    { status: 501 }
  );
}
