import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const packages = await prisma.packageOffer.findMany({
      where: { isFeatured: true },
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });

    return NextResponse.json(packages);
  } catch (error) {
    console.error("Error fetching public packages:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
