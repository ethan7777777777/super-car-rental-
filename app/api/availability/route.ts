import { NextRequest, NextResponse } from "next/server";
import { isVehicleAvailable } from "@/lib/availability";
import { parseISODate } from "@/lib/date";

export async function GET(req: NextRequest) {
  const vehicleId = req.nextUrl.searchParams.get("vehicleId");
  const startDate = req.nextUrl.searchParams.get("startDate");
  const endDate = req.nextUrl.searchParams.get("endDate");
  if (!vehicleId || !startDate || !endDate) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  const available = await isVehicleAvailable(vehicleId, parseISODate(startDate), parseISODate(endDate));
  return NextResponse.json({ available });
}
