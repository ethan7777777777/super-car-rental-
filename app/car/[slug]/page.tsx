import Image from "next/image";
import { notFound } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import { prisma } from "@/lib/prisma";

export default async function CarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const car = await prisma.vehicle.findUnique({ where: { slug } });
  if (!car) return notFound();
  const images = JSON.parse(car.images) as string[];
  return <div className="container"><h1>{car.name}</h1><div className="grid">{images.map((src, i) => <Image key={i} src={src} alt={car.name} width={800} height={600} />)}</div><p>{car.description}</p><p><strong>${car.pricePerDay}/day</strong></p><BookingForm vehicleId={car.id} pricePerDay={car.pricePerDay} /></div>;
}
