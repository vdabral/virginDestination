import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const promos = await prisma.promoCode.findMany({
      orderBy: { id: "desc" },
    });

    return NextResponse.json(promos);
  } catch (error: unknown) {
    console.error("Error fetching promos:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      code,
      title,
      description,
      discountType,
      discountValue,
      minBookingAmount,
      validFrom,
      validTo,
      isActive,
    } = body;

    if (!code || !title || discountValue === undefined) {
      return NextResponse.json({ error: "Code, title, and discountValue are required" }, { status: 400 });
    }

    const cleanCode = code.trim().toUpperCase().replace(/\s+/g, "");

    const existing = await prisma.promoCode.findUnique({
      where: { code: cleanCode },
    });
    if (existing) {
      return NextResponse.json({ error: `Promo code "${cleanCode}" already exists` }, { status: 400 });
    }

    const promo = await prisma.promoCode.create({
      data: {
        code: cleanCode,
        title: title.trim(),
        description: description || "",
        discountType: discountType || "PERCENT",
        discountValue: parseFloat(discountValue),
        minBookingAmount: minBookingAmount ? parseFloat(minBookingAmount) : null,
        validFrom: validFrom ? new Date(validFrom) : new Date(),
        validTo: validTo ? new Date(validTo) : new Date("2030-12-31"),
        isActive: isActive ?? true,
      },
    });

    return NextResponse.json(promo, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating promo:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
