"use client";

import { useActionState, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { createBannerAction, updateBannerAction, type BannerFormState } from "./actions";
import type { Banner } from "@/lib/types";

export function BannerForm({ banner }: { banner?: Banner }) {
  const action = banner
    ? (state: BannerFormState | undefined, formData: FormData) =>
        updateBannerAction(banner.id, state, formData)
    : createBannerAction;
  const [state, formAction, isPending] = useActionState(action, undefined);

  const [imageUrl, setImageUrl] = useState(banner?.imageUrl ?? null);
  const [removeImage, setRemoveImage] = useState(false);
  const [newPreview, setNewPreview] = useState<string | null>(null);

  return (
    <form action={formAction} className="max-w-xl space-y-6">
      <input type="hidden" name="removeImage" value={removeImage ? "1" : "0"} />

      <div className="space-y-2">
        <Label htmlFor="title">Título</Label>
        <Input id="title" name="title" defaultValue={banner?.title} required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="subtitle">Subtítulo</Label>
        <Input id="subtitle" name="subtitle" defaultValue={banner?.subtitle} required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="linkUrl">Link</Label>
          <Input
            id="linkUrl"
            name="linkUrl"
            defaultValue={banner?.linkUrl ?? "#catalogo"}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="linkLabel">Texto do botão</Label>
          <Input
            id="linkLabel"
            name="linkLabel"
            defaultValue={banner?.linkLabel ?? "Ver catálogo"}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="order">Ordem</Label>
          <Input
            id="order"
            name="order"
            type="number"
            min="0"
            defaultValue={banner?.order ?? 0}
            required
          />
        </div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm text-neutral-300">
          <Switch name="isActive" defaultChecked={banner?.isActive ?? true} />
          Ativo
        </label>
      </div>

      <div className="space-y-3">
        <Label>Imagem de fundo</Label>
        {imageUrl && !removeImage && (
          <div className="relative w-full max-w-xs">
            {/* eslint-disable-next-line @next/next/no-img-element -- admin preview, not the public storefront */}
            <img src={imageUrl} alt="" className="aspect-video w-full rounded-md object-cover" />
            <button
              type="button"
              onClick={() => {
                setRemoveImage(true);
                setImageUrl(null);
              }}
              className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-black text-white"
              aria-label="Remover imagem"
            >
              <X className="size-3" />
            </button>
          </div>
        )}
        <Input
          type="file"
          name="image"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (newPreview) URL.revokeObjectURL(newPreview);
            setNewPreview(file ? URL.createObjectURL(file) : null);
          }}
        />
        {newPreview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={newPreview}
            alt=""
            className="aspect-video w-full max-w-xs rounded-md object-cover"
          />
        )}
        <p className="text-xs text-neutral-500">
          Sem imagem, a hero usa um gradiente placeholder derivado do id do banner.
        </p>
      </div>

      {state?.error && <p className="text-sm text-red-500">{state.error}</p>}

      <Button
        type="submit"
        size="lg"
        disabled={isPending}
        className="bg-orange-500 hover:bg-orange-600"
      >
        {isPending ? "Salvando..." : "Salvar banner"}
      </Button>
    </form>
  );
}
