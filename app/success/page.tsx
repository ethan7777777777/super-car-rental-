import { prisma } from "@/lib/prisma";

export default async function Success({ searchParams }: { searchParams: Promise<{ bookingId?: string }> }) {
  const { bookingId } = await searchParams;
  if (bookingId) await prisma.booking.update({ where: { id: bookingId }, data: { paymentStatus: "PAID", status: "PENDING" } }).catch(() => null);
  return <div className="container"><h1>Booking Submitted</h1><p>Your booking and payment were received. Our team will confirm shortly.</p></div>;
}
