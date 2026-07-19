"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { uploadImages, deleteImages } from "@/lib/storage";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado");
}

const bannerSchema = z.object({
  title: z.string().min(1, "Informe o título."),
  subtitle: z.string().min(1, "Informe o subtítulo."),
  linkUrl: z.string().min(1, "Informe o link."),
  linkLabel: z.string().min(1, "Informe o texto do botão."),
  order: z.coerce.number().int().min(0),
  isActive: z.boolean(),
});

export interface BannerFormState {
  error?: string;
}

function parseBannerForm(formData: FormData) {
  return bannerSchema.safeParse({
    title: formData.get("title"),
    subtitle: formData.get("subtitle"),
    linkUrl: formData.get("linkUrl"),
    linkLabel: formData.get("linkLabel"),
    order: formData.get("order"),
    isActive: formData.get("isActive") !== null,
  });
}

function getNewImageFile(formData: FormData): File | null {
  const file = formData.get("image");
  return file instanceof File && file.size > 0 ? file : null;
}

export async function createBannerAction(
  _prevState: BannerFormState | undefined,
  formData: FormData,
): Promise<BannerFormState> {
  await requireAdmin();

  const parsed = parseBannerForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const newImage = getNewImageFile(formData);
  let imageUrl: string | null = null;
  if (newImage) {
    try {
      [imageUrl] = await uploadImages([newImage], "banners");
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Falha ao enviar imagem." };
    }
  }

  await db.banner.create({ data: { ...parsed.data, imageUrl } });

  revalidatePath("/");
  revalidatePath("/admin/banners");
  redirect("/admin/banners");
}

export async function updateBannerAction(
  bannerId: string,
  _prevState: BannerFormState | undefined,
  formData: FormData,
): Promise<BannerFormState> {
  await requireAdmin();

  const parsed = parseBannerForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const newImage = getNewImageFile(formData);
  const removeImage = formData.get("removeImage") === "1";

  const current = await db.banner.findUnique({ where: { id: bannerId } });
  let imageUrl = current?.imageUrl ?? null;
  const oldImageUrl = current?.imageUrl ?? null;

  if (newImage) {
    try {
      [imageUrl] = await uploadImages([newImage], "banners");
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Falha ao enviar imagem." };
    }
  } else if (removeImage) {
    imageUrl = null;
  }

  await db.banner.update({ where: { id: bannerId }, data: { ...parsed.data, imageUrl } });

  if (oldImageUrl && oldImageUrl !== imageUrl) {
    await deleteImages([oldImageUrl]).catch(() => {});
  }

  revalidatePath("/");
  revalidatePath("/admin/banners");
  redirect("/admin/banners");
}

export async function deleteBannerAction(bannerId: string) {
  await requireAdmin();

  const banner = await db.banner.findUnique({ where: { id: bannerId } });
  await db.banner.delete({ where: { id: bannerId } });
  if (banner?.imageUrl) {
    await deleteImages([banner.imageUrl]).catch(() => {});
  }

  revalidatePath("/");
  revalidatePath("/admin/banners");
}

export async function toggleBannerActiveAction(bannerId: string, isActive: boolean) {
  await requireAdmin();
  await db.banner.update({ where: { id: bannerId }, data: { isActive } });
  revalidatePath("/");
  revalidatePath("/admin/banners");
}
