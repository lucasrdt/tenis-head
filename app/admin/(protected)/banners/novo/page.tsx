import { BannerForm } from "../banner-form";

export default function NovoBannerPage() {
  return (
    <div>
      <h1 className="text-2xl font-black uppercase tracking-tight">Novo banner</h1>
      <div className="mt-6">
        <BannerForm />
      </div>
    </div>
  );
}
