import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.vehicle.createMany({
    data: [
      {
        name: "Ferrari SF90 Stradale",
        slug: "ferrari-sf90-stradale",
        description: "Hybrid hypercar with breathtaking acceleration and elegant Italian design.",
        pricePerDay: 3500,
        images: JSON.stringify([
          "https://images.unsplash.com/photo-1544636331-e26879cd4d9b",
          "https://images.unsplash.com/photo-1507136566006-cfc505b114fc"
        ])
      },
      {
        name: "Lamborghini Huracán EVO",
        slug: "lamborghini-huracan-evo",
        description: "Naturally aspirated V10 supercar crafted for immersive performance.",
        pricePerDay: 2800,
        images: JSON.stringify([
          "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98",
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
        ])
      }
    ],
    skipDuplicates: true
  });
}

main().finally(async () => prisma.$disconnect());
