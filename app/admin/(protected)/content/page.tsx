import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import ContentManager, { SectionData, PageData } from "./ContentManager";

export default async function AdminContentPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const sections = await prisma.section.findMany({
    include: {
      page: true,
    },
    orderBy: [
      { pageId: "asc" },
      { order: "asc" },
    ],
  });

  const pages = await prisma.page.findMany({
    orderBy: { slug: "asc" },
  });

  const serializedSections: SectionData[] = sections.map((s) => ({
    id: s.id,
    type: s.type,
    title: s.title,
    subtitle: s.subtitle,
    isEnabled: s.isEnabled,
    order: s.order,
    pageId: s.pageId,
    content: s.content,
    images: s.images,
    ctaButtons: s.ctaButtons,
    page: { id: s.page.id, slug: s.page.slug },
  }));

  const serializedPages: PageData[] = pages.map((p) => ({
    id: p.id,
    slug: p.slug,
  }));

  return <ContentManager initialSections={serializedSections} pages={serializedPages} />;
}
