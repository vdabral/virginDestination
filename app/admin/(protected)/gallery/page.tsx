import prisma from "@/lib/prisma";
import GalleryManager from "./GalleryManager";

export const revalidate = 0;

export default async function AdminGalleryPage() {
  const images = await prisma.galleryImage.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "desc" }],
  });

  return <GalleryManager initialImages={images} />;
}
