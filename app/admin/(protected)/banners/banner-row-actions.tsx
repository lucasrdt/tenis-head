"use client";

import { useTransition } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteBannerAction, toggleBannerActiveAction } from "./actions";

export function BannerRowActions({
  bannerId,
  bannerTitle,
  isActive,
}: {
  bannerId: string;
  bannerTitle: string;
  isActive: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-3">
      <Switch
        checked={isActive}
        disabled={isPending}
        onCheckedChange={(checked) =>
          startTransition(() => {
            toggleBannerActiveAction(bannerId, checked);
          })
        }
        aria-label={isActive ? "Desativar banner" : "Ativar banner"}
      />
      <Button
        variant="ghost"
        size="icon"
        nativeButton={false}
        render={<Link href={`/admin/banners/${bannerId}`} aria-label="Editar" />}
      >
        <Pencil className="size-4" />
      </Button>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="text-red-500 hover:text-red-400"
              aria-label="Excluir"
            />
          }
        >
          <Trash2 className="size-4" />
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir &quot;{bannerTitle}&quot;?</AlertDialogTitle>
            <AlertDialogDescription>
              Essa ação não pode ser desfeita. O banner e sua imagem serão removidos
              permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => startTransition(() => deleteBannerAction(bannerId))}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
