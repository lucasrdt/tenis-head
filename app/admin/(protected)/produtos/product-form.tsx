"use client";

import { useActionState, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/lib/constants";
import { createProductAction, updateProductAction, type ProductFormState } from "./actions";
import type { Product } from "@/lib/types";

const categoryLabels: Record<string, string> = Object.fromEntries(
  categories.map((c) => [c.value, c.label]),
);

export function ProductForm({ product }: { product?: Product }) {
  const action = product
    ? (state: ProductFormState | undefined, formData: FormData) =>
        updateProductAction(product.id, state, formData)
    : createProductAction;
  const [state, formAction, isPending] = useActionState(action, undefined);

  const [sizes, setSizes] = useState(
    product?.sizes.length ? product.sizes : [{ size: "", stock: 0 }],
  );
  const [existingImages, setExistingImages] = useState(product?.images ?? []);
  const [removedImageUrls, setRemovedImageUrls] = useState<string[]>([]);
  const [newImagePreviews, setNewImagePreviews] = useState<string[]>([]);

  function updateSizeRow(index: number, field: "size" | "stock", value: string) {
    setSizes((prev) =>
      prev.map((row, i) =>
        i === index
          ? { ...row, [field]: field === "stock" ? Math.max(0, Number(value) || 0) : value }
          : row,
      ),
    );
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    newImagePreviews.forEach((url) => URL.revokeObjectURL(url));
    setNewImagePreviews(files.map((f) => URL.createObjectURL(f)));
  }

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
      <input type="hidden" name="sizesJson" value={JSON.stringify(sizes)} />
      <input
        type="hidden"
        name="removedImageUrlsJson"
        value={JSON.stringify(removedImageUrls)}
      />

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" name="name" defaultValue={product?.name} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="brand">Marca</Label>
          <Input id="brand" name="brand" defaultValue={product?.brand} required />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Categoria</Label>
        <Select name="category" defaultValue={product?.category ?? "masculino"}>
          <SelectTrigger className="w-full">
            <SelectValue>{(v: string) => categoryLabels[v] ?? v}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={product?.description}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price">Preço</Label>
          <Input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            defaultValue={product?.price}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="salePrice">Preço promocional</Label>
          <Input
            id="salePrice"
            name="salePrice"
            type="number"
            step="0.01"
            min="0"
            defaultValue={product?.salePrice ?? ""}
            placeholder="Deixe em branco se não houver"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-neutral-300">
          <Switch name="isFeatured" defaultChecked={product?.isFeatured} />
          Destaque (Mais Procurados)
        </label>
        <label className="flex items-center gap-2 text-sm text-neutral-300">
          <Switch name="isNew" defaultChecked={product?.isNew} />
          Lançamento
        </label>
        <label className="flex items-center gap-2 text-sm text-neutral-300">
          <Switch name="isActive" defaultChecked={product?.isActive ?? true} />
          Ativo
        </label>
      </div>

      <div className="space-y-3">
        <Label>Tamanhos e estoque</Label>
        <div className="space-y-2">
          {sizes.map((row, i) => (
            <div key={i} className="flex items-center gap-2">
              <Input
                value={row.size}
                onChange={(e) => updateSizeRow(i, "size", e.target.value)}
                placeholder="Tam. (ex: 40)"
                className="w-32"
              />
              <Input
                type="number"
                min="0"
                value={row.stock}
                onChange={(e) => updateSizeRow(i, "stock", e.target.value)}
                placeholder="Estoque"
                className="w-32"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setSizes((prev) => prev.filter((_, idx) => idx !== i))}
                disabled={sizes.length === 1}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1.5"
          onClick={() => setSizes((prev) => [...prev, { size: "", stock: 0 }])}
        >
          <Plus className="size-4" />
          Adicionar tamanho
        </Button>
      </div>

      <div className="space-y-3">
        <Label>Imagens</Label>
        {existingImages.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {existingImages.map((img) => (
              <div key={img.url} className="relative size-20">
                {/* eslint-disable-next-line @next/next/no-img-element -- admin preview thumbnail, not the public storefront */}
                <img
                  src={img.url}
                  alt=""
                  className="size-20 rounded-md object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setExistingImages((prev) => prev.filter((i) => i.url !== img.url));
                    setRemovedImageUrls((prev) => [...prev, img.url]);
                  }}
                  className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-black text-white"
                  aria-label="Remover imagem"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}
        <Input type="file" name="images" multiple accept="image/*" onChange={handleImageChange} />
        {newImagePreviews.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {newImagePreviews.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" className="size-20 rounded-md object-cover" />
            ))}
          </div>
        )}
        <p className="text-xs text-neutral-500">
          Sem foto ainda? Sem problema — o produto usa um visual placeholder até você enviar uma
          imagem.
        </p>
      </div>

      {state?.error && <p className="text-sm text-red-500">{state.error}</p>}

      <Button type="submit" size="lg" disabled={isPending} className="bg-orange-500 hover:bg-orange-600">
        {isPending ? "Salvando..." : "Salvar produto"}
      </Button>
    </form>
  );
}
