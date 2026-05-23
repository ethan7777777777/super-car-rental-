import { prisma } from "@/lib/prisma";

export async function isVehicleAvailable(vehicleId: string, startDate: Date, endDate: Date) {
  const [bookingConflict, blockConflict] = await Promise.all([
    prisma.booking.findFirst({
      where: {
        vehicleId,
        status: { not: "REJECTED" },
        startDate: { lte: endDate },
        endDate: { gte: startDate }
      }
    }),
    prisma.vehicleBlock.findFirst({
      where: { vehicleId, startDate: { lte: endDate }, endDate: { gte: startDate } }
    })
  ]);

  return !bookingConflict && !blockConflict;
}
