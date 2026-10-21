import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const attractions = await prisma.attraction.findMany({
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });

    return NextResponse.json(attractions);
  } catch (error) {
    console.error("Error fetching public attractions:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
