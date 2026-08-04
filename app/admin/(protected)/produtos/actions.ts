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

const sizeSchema = z.object({
  size: z.string().min(1),
  stock: z.coerce.number().int().min(0),
});

const productSchema = z.object({
  name: z.string().min(1, "Informe o nome."),
  brand: z.string().min(1, "Informe a marca."),
  category: z.enum(["masculino", "feminino", "unissex"]),
  description: z.string().min(1, "Informe a descrição."),
  price: z.coerce.number().positive("Preço deve ser maior que zero."),
  salePrice: z
    .union([z.coerce.number().positive(), z.nan(), z.literal("")])
    .optional()
    .transform((v) => (typeof v === "number" && !Number.isNaN(v) ? v : null)),
  isFeatured: z.boolean(),
  isNew: z.boolean(),
  isActive: z.boolean(),
  sizes: z.array(sizeSchema).min(1, "Adicione ao menos um tamanho."),
});

export interface ProductFormState {
  error?: string;
}

function parseProductForm(formData: FormData) {
  let sizes: unknown = [];
  try {
    sizes = JSON.parse(String(formData.get("sizesJson") ?? "[]"));
  } catch {
    sizes = [];
  }

  return productSchema.safeParse({
    name: formData.get("name"),
    brand: formData.get("brand"),
    category: formData.get("category"),
    description: formData.get("description"),
    price: formData.get("price"),
    salePrice: formData.get("salePrice"),
    isFeatured: formData.get("isFeatured") !== null,
    isNew: formData.get("isNew") !== null,
    isActive: formData.get("isActive") !== null,
    sizes,
  });
}

function getNewImageFiles(formData: FormData): File[] {
  return formData.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
}

export async function createProductAction(
  _prevState: ProductFormState | undefined,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const newImages = getNewImageFiles(formData);
  let imageUrls: string[] = [];
  if (newImages.length > 0) {
    try {
      imageUrls = await uploadImages(newImages, "products");
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Falha ao enviar imagens." };
    }
  }

  const { sizes, salePrice, ...data } = parsed.data;

  await db.product.create({
    data: {
      ...data,
      salePrice,
      isSale: salePrice != null,
      sizes: { create: sizes },
      images: { create: imageUrls.map((url, order) => ({ url, order })) },
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/produtos");
  redirect("/admin/produtos");
}

export async function updateProductAction(
  productId: string,
  _prevState: ProductFormState | undefined,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const newImages = getNewImageFiles(formData);
  let newImageUrls: string[] = [];
  if (newImages.length > 0) {
    try {
      newImageUrls = await uploadImages(newImages, "products");
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Falha ao enviar imagens." };
    }
  }

  let removedUrls: string[] = [];
  try {
    removedUrls = JSON.parse(String(formData.get("removedImageUrlsJson") ?? "[]"));
  } catch {
    removedUrls = [];
  }

  const { sizes, salePrice, ...data } = parsed.data;

  await db.$transaction(async (tx) => {
    await tx.product.update({
      where: { id: productId },
      data: { ...data, salePrice, isSale: salePrice != null },
    });

    await tx.productSize.deleteMany({ where: { productId } });
    await tx.productSize.createMany({
      data: sizes.map((s) => ({ ...s, productId })),
    });

    if (removedUrls.length > 0) {
      await tx.productImage.deleteMany({ where: { productId, url: { in: removedUrls } } });
    }
    if (newImageUrls.length > 0) {
      const existingCount = await tx.productImage.count({ where: { productId } });
      await tx.productImage.createMany({
        data: newImageUrls.map((url, i) => ({ url, order: existingCount + i, productId })),
      });
    }
  });

  if (removedUrls.length > 0) {
    await deleteImages(removedUrls).catch(() => {});
  }

  revalidatePath("/");
  revalidatePath("/admin/produtos");
  redirect("/admin/produtos");
}

export async function deleteProductAction(productId: string) {
  await requireAdmin();

  const images = await db.productImage.findMany({ where: { productId } });
  await db.product.delete({ where: { id: productId } });
  await deleteImages(images.map((i) => i.url)).catch(() => {});

  revalidatePath("/");
  revalidatePath("/admin/produtos");
}

export async function toggleActiveAction(productId: string, isActive: boolean) {
  await requireAdmin();
  await db.product.update({ where: { id: productId }, data: { isActive } });
  revalidatePath("/");
  revalidatePath("/admin/produtos");
}
