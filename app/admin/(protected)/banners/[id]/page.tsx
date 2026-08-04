import { notFound } from "next/navigation";
import { getBannerByIdAdmin } from "@/lib/data-access/banners";
import { BannerForm } from "../banner-form";

export default async function EditarBannerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const banner = await getBannerByIdAdmin(id);
  if (!banner) notFound();

  return (
    <div>
      <h1 className="text-2xl font-black uppercase tracking-tight">Editar banner</h1>
      <div className="mt-6">
        <BannerForm banner={banner} />
      </div>
    </div>
  );
}
