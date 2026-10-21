import prisma from "@/lib/prisma";
import FeaturesPackagesHub from "./FeaturesPackagesHub";

export const revalidate = 0;

export default async function AdminFeaturesPackagesPage() {
  const [attractions, packages, activities] = await Promise.all([
    prisma.attraction.findMany({
      orderBy: [{ order: "asc" }, { id: "desc" }],
    }),
    prisma.packageOffer.findMany({
      orderBy: [{ order: "asc" }, { id: "desc" }],
    }),
    prisma.activity.findMany({
      orderBy: [{ id: "desc" }],
    }),
  ]);

  return (
    <FeaturesPackagesHub
      initialAttractions={attractions}
      initialPackages={packages}
      initialActivities={activities}
    />
  );
}
