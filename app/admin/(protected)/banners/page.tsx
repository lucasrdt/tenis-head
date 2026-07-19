import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getAllBannersAdmin } from "@/lib/data-access/banners";
import { BannerRowActions } from "./banner-row-actions";

export default async function AdminBannersPage() {
  const banners = await getAllBannersAdmin();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black uppercase tracking-tight">Banners</h1>
        <Button
          nativeButton={false}
          render={<Link href="/admin/banners/novo" />}
          className="gap-1.5"
        >
          <Plus className="size-4" />
          Novo banner
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {banners.map((banner) => (
          <div key={banner.id} className="rounded-lg border border-white/10 p-4">
            <div
              className="aspect-video w-full rounded-md bg-cover bg-center"
              style={{
                background: banner.imageUrl
                  ? `url(${banner.imageUrl}) center/cover`
                  : `linear-gradient(135deg, ${banner.accentColor}, black)`,
              }}
            />
            <div className="mt-3 flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-white">{banner.title}</p>
                <p className="text-xs text-neutral-400">{banner.subtitle}</p>
                <p className="mt-1 text-xs text-neutral-500">Ordem: {banner.order}</p>
              </div>
              <BannerRowActions
                bannerId={banner.id}
                bannerTitle={banner.title}
                isActive={banner.isActive}
              />
            </div>
          </div>
        ))}
      </div>
      {banners.length === 0 && (
        <p className="mt-8 text-center text-sm text-neutral-500">Nenhum banner cadastrado.</p>
      )}
    </div>
  );
}
