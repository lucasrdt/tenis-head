import { MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/site/icons/instagram-icon";
import { STORE_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-lg font-black tracking-tight text-white">
            TÊNIS<span className="text-orange-500">HEAD</span>
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            © {new Date().getFullYear()} Tênis Head. Catálogo digital, pedidos via WhatsApp.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-orange-500 hover:text-orange-500"
            aria-label="Instagram"
          >
            <InstagramIcon className="size-4" />
          </a>
          <a
            href={`https://wa.me/${STORE_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-emerald-500 hover:text-emerald-500"
            aria-label="WhatsApp"
          >
            <MessageCircle className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
