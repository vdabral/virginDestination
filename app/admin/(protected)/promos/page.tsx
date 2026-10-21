import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import PromosManager, { PromoData } from "./PromosManager";

export default async function AdminPromosPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const promos = await prisma.promoCode.findMany({
    orderBy: { id: "desc" },
  });

  const serializedPromos: PromoData[] = promos.map((p) => ({
    id: p.id,
    code: p.code,
    title: p.title,
    description: p.description,
    discountType: p.discountType,
    discountValue: p.discountValue,
    minBookingAmount: p.minBookingAmount,
    validFrom: p.validFrom.toISOString(),
    validTo: p.validTo.toISOString(),
    isActive: p.isActive,
  }));

  return <PromosManager initialPromos={serializedPromos} />;
}
