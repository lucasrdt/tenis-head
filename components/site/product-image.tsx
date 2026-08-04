import Image from "next/image";
import { ProductImagePlaceholder } from "@/components/site/product-image-placeholder";

export function ProductImage({
  url,
  accentColor,
  label,
  className,
  sizes,
}: {
  url?: string | null;
  accentColor: string;
  label: string;
  className?: string;
  sizes?: string;
}) {
  if (url && !url.startsWith("mock:")) {
    return (
      <div className={`relative overflow-hidden ${className ?? ""}`}>
        <Image
          src={url}
          alt={label}
          fill
          sizes={sizes ?? "(max-width: 768px) 50vw, 25vw"}
          className="object-cover"
        />
      </div>
    );
  }

  return <ProductImagePlaceholder accentColor={accentColor} label={label} className={className} />;
}
