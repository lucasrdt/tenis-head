import { SneakerIcon } from "@/components/site/icons/sneaker-icon";

/**
 * Stand-in for real product photography (Fase 2 swaps this for Supabase-hosted
 * images). Keeps the catalog visually distinct per product via accentColor
 * without depending on any external image source.
 */
export function ProductImagePlaceholder({
  accentColor,
  label,
  className,
}: {
  accentColor: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className ?? ""}`}
      style={{
        background: `linear-gradient(135deg, ${accentColor} 0%, color-mix(in srgb, ${accentColor} 40%, black) 100%)`,
      }}
    >
      <SneakerIcon className="w-2/3 text-black/70 drop-shadow-sm" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
