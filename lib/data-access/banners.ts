import { cache } from "react";
import { db } from "@/lib/db";
import { colorFromId } from "@/lib/color-from-id";
import type { Banner } from "@/lib/types";

function mapBanner(banner: {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string | null;
  linkUrl: string;
  linkLabel: string;
  order: number;
  isActive: boolean;
}): Banner {
  return {
    id: banner.id,
    title: banner.title,
    subtitle: banner.subtitle,
    imageUrl: banner.imageUrl,
    linkUrl: banner.linkUrl,
    linkLabel: banner.linkLabel,
    order: banner.order,
    isActive: banner.isActive,
    accentColor: colorFromId(banner.id),
  };
}

/** Active hero banners, ordered for display. Cached per request. */
export const getActiveBanners = cache(async (): Promise<Banner[]> => {
  const rows = await db.banner.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
  return rows.map(mapBanner);
});

/** All banners regardless of isActive — for the admin listing. */
export const getAllBannersAdmin = cache(async (): Promise<Banner[]> => {
  const rows = await db.banner.findMany({ orderBy: { order: "asc" } });
  return rows.map(mapBanner);
});

export async function getBannerByIdAdmin(id: string): Promise<Banner | null> {
  const row = await db.banner.findUnique({ where: { id } });
  return row ? mapBanner(row) : null;
}
