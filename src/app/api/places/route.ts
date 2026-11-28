import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ error: "Browse onboarded providers in Pet Services." }, { status: 410 });
}
