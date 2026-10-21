import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    // Support both 'files' and 'file' field names
    const fileEntries = [
      ...formData.getAll("files"),
      ...formData.getAll("file"),
    ];

    if (fileEntries.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const uploadedUrls: string[] = [];

    for (const entry of fileEntries) {
      if (typeof entry === "object" && "arrayBuffer" in entry) {
        const file = entry as File;
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Sanitize original filename
        const ext = path.extname(file.name) || ".jpg";
        const base = path
          .basename(file.name, ext)
          .replace(/[^a-zA-Z0-9_-]/g, "_")
          .substring(0, 40);

        const uniqueFilename = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}_${base}${ext}`;
        const filePath = path.join(uploadsDir, uniqueFilename);

        fs.writeFileSync(filePath, buffer);
        uploadedUrls.push(`/uploads/${uniqueFilename}`);
      }
    }

    return NextResponse.json({
      success: true,
      urls: uploadedUrls,
      count: uploadedUrls.length,
    });
  } catch (error: unknown) {
    console.error("Upload error:", error);
    const errorMessage = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
