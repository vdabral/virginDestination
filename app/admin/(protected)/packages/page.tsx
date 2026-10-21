import prisma from "@/lib/prisma";
import PackagesManager from "./PackagesManager";

export const revalidate = 0;

export default async function AdminPackagesPage() {
  const packages = await prisma.packageOffer.findMany({
    orderBy: [{ order: "asc" }, { id: "desc" }],
  });

  return <PackagesManager initialPackages={packages} />;
}
