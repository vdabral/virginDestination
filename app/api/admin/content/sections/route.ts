import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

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
      where: { pageId: parseInt(pageId.toString()) },
      orderBy: { order: 'desc' },
      take: 1,
    });
    const order = existingSections.length > 0 ? existingSections[0].order + 1 : 0;

    const newSection = await prisma.section.create({
      data: {
        pageId: parseInt(pageId.toString()),
        type,
        title: title || null,
        subtitle: subtitle || null,
        isEnabled: isEnabled ?? true,
        content: content || {},
        images: images || [],
        ctaButtons: ctaButtons || [],
        order,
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
