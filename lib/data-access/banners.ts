import { cache } from "react";
import { db } from "@/lib/db";
import { colorFromId } from "@/lib/color-from-id";
import type { Banner } from "@/lib/types";

/** Active hero banners, ordered for display. Cached per request. */
export const getActiveBanners = cache(async (): Promise<Banner[]> => {
  const rows = await db.banner.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });

  return rows.map((banner) => ({
    id: banner.id,
    title: banner.title,
    subtitle: banner.subtitle,
    imageUrl: banner.imageUrl,
    linkUrl: banner.linkUrl,
    linkLabel: banner.linkLabel,
    order: banner.order,
    isActive: banner.isActive,
    accentColor: colorFromId(banner.id),
  }));
});
