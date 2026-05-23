import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const cars = await prisma.vehicle.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" } });
  return <div className="container"><h1>Luxury Supercar Fleet</h1><div className="grid">{cars.map((car) => {
    const images = JSON.parse(car.images) as string[];
    return <Link className="card" href={`/car/${car.slug}`} key={car.id}><Image src={images[0]} alt={car.name} width={800} height={600} /><div className="p16"><h3>{car.name}</h3><p>${car.pricePerDay}/day</p></div></Link>;
  })}</div></div>;
}
