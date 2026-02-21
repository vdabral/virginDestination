import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import ContentManager from "./ContentManager";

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

  // Prisma returns standard types that Next.js component serialization generally handles well,
  // except sometimes for Decimal/Date objects. We only care about page slugs/ids and string items for now.
  // Converting pages and sections to simple JS arrays just in case to avoid 'Only plain objects can be passed to Client Components from Server Components' errors if any Date/relational complexity sneaks in.
  
  const serializedSections = sections.map(s => ({
    id: s.id,
    type: s.type,
    title: s.title,
    isEnabled: s.isEnabled,
    page: { id: s.page.id, slug: s.page.slug }
  }));

  const serializedPages = pages.map(p => ({
    id: p.id,
    slug: p.slug
  }));

  return <ContentManager initialSections={serializedSections} pages={serializedPages} />;
}
