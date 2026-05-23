import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { parseISODate } from "@/lib/date";
import { isVehicleAvailable } from "@/lib/availability";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const car = await prisma.vehicle.findUnique({ where: { id: body.vehicleId } });
    if (!car) return NextResponse.json({ error: "Car not found" }, { status: 404 });

    const startDate = parseISODate(body.startDate);
    const endDate = parseISODate(body.endDate);
    const available = await isVehicleAvailable(car.id, startDate, endDate);
    if (!available) return NextResponse.json({ error: "Dates already booked" }, { status: 409 });

    const days = Math.floor((endDate.getTime() - startDate.getTime()) / 86400000) + 1;
    const total = days * car.pricePerDay;
    const amount = body.paymentMode === "deposit" ? Math.ceil(total * 0.3) : total;

    const user = await prisma.user.upsert({
      where: { email: body.email },
      update: { name: body.name, phone: body.phone, licenseUrl: body.licenseUrl },
      create: { name: body.name, email: body.email, phone: body.phone, licenseUrl: body.licenseUrl }
    });

    const booking = await prisma.booking.create({
      data: { userId: user.id, vehicleId: car.id, startDate, endDate, totalAmount: amount, termsAccepted: !!body.terms }
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [{ price_data: { currency: "usd", unit_amount: amount * 100, product_data: { name: `${car.name} Rental` } }, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?bookingId=${booking.id}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cancel?bookingId=${booking.id}`,
      metadata: { bookingId: booking.id }
    });

    await prisma.booking.update({ where: { id: booking.id }, data: { stripeSessionId: session.id } });
    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json({ error: "Payment setup failed" }, { status: 500 });
  }
}
