import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const sections = await prisma.section.findMany({
      include: { page: true },
      orderBy: [
        { pageId: "asc" },
        { order: "asc" },
      ],
    });

    return NextResponse.json(sections);
  } catch (error: unknown) {
    console.error("Error fetching sections:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { pageId, type, title, subtitle, content, images, ctaButtons, isEnabled } = body;

    if (!pageId || !type) {
      return NextResponse.json(
        { error: "pageId and type are required" },
        { status: 400 }
      );
    }

    // Determine order
    const existingSections = await prisma.section.findMany({
      where: { pageId: parseInt(pageId.toString(), 10) },
      orderBy: { order: "desc" },
      take: 1,
    });
    const order = existingSections.length > 0 ? existingSections[0].order + 1 : 1;

    const newSection = await prisma.section.create({
      data: {
        pageId: parseInt(pageId.toString(), 10),
        type,
        title: title || null,
        subtitle: subtitle || null,
        isEnabled: isEnabled ?? true,
        content: content || {},
        images: images || [],
        ctaButtons: ctaButtons || [],
        order,
      },
      include: {
        page: true,
      },
    });

    return NextResponse.json(newSection, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating section:", error);
    return NextResponse.json(
      { error: "Failed to create section" },
      { status: 500 }
    );
  }
}
