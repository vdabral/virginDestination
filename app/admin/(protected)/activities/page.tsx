import prisma from "@/lib/prisma";
import ActivitiesManager from "./ActivitiesManager";

export const revalidate = 0;

export default async function AdminActivitiesPage() {
  const activities = await prisma.activity.findMany({
    orderBy: { id: "desc" },
  });

  return <ActivitiesManager initialActivities={activities} />;
}
