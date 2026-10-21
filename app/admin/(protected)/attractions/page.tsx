import prisma from "@/lib/prisma";
import AttractionsManager from "./AttractionsManager";

export const revalidate = 0;

export default async function AdminAttractionsPage() {
  const attractions = await prisma.attraction.findMany({
    orderBy: [{ order: "asc" }, { id: "desc" }],
  });

  return <AttractionsManager initialAttractions={attractions} />;
}
