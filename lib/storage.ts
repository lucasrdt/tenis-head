import { createClient } from "@supabase/supabase-js";

const BUCKET = "site-images";

function getStorageClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error(
      "SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY não configurados — upload de imagem indisponível.",
    );
  }
  return createClient(url, serviceRoleKey);
}

/** Uploads images under `folder/` in the public bucket, returning their public URLs in order. */
export async function uploadImages(files: File[], folder: "products" | "banners"): Promise<string[]> {
  const supabase = getStorageClient();
  const urls: string[] = [];

  for (const file of files) {
    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${folder}/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
      contentType: file.type,
      upsert: false,
    });
    if (error) throw new Error(`Falha ao enviar imagem: ${error.message}`);
    urls.push(supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
  }

  return urls;
}

/** Deletes stored images by their public URLs (best-effort; ignores files not found). */
export async function deleteImages(urls: string[]): Promise<void> {
  if (urls.length === 0) return;
  const supabase = getStorageClient();
  const paths = urls.map((url) => url.split(`${BUCKET}/`).pop()).filter((p): p is string => !!p);
  if (paths.length === 0) return;
  await supabase.storage.from(BUCKET).remove(paths);
}
