import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cacheTag } from "next/cache";
import { initialProfile, normalize, validate, type Profile } from "@/data/profile";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_PUBLISHABLE_KEY;
export const owner = process.env.SUPABASE_OWNER_ID;
export const configured = Boolean(url && key && owner);

export async function getPublished(): Promise<Profile> {
  "use cache";
  cacheTag("profile");
  if (!url || !key) return initialProfile;
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await db.from("portfolio").select("content").eq("version", "published").maybeSingle();
  if (error) throw new Error("Gagal membaca profil terbit.");
  return data ? readProfile(data.content) : initialProfile;
}

function readProfile(value: Profile) {
  if (Object.keys(validate(value)).length) throw new Error("Profil tidak valid.");
  return normalize(value);
}

export async function session(writable = false) {
  if (!url || !key || !owner) throw new Error("Supabase belum dikonfigurasi.");
  const jar = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll(changes) {
        if (writable) changes.forEach(({ name, value, options }) => jar.set(name, value, options));
      },
    },
  });
}

export async function ownerSession(writable = false) {
  const db = await session(writable);
  const { data: { user }, error } = await db.auth.getUser();
  return !error && user && user.id === owner ? db : null;
}

export async function versions(db: Awaited<ReturnType<typeof session>>) {
  const { data, error } = await db.from("portfolio").select("version,content");
  if (error) throw new Error("Profil tidak bisa dibuka.");
  const published = data.find(row => row.version === "published");
  const draft = data.find(row => row.version === "draft");
  return {
    published: published ? readProfile(published.content) : initialProfile,
    draft: draft ? readProfile(draft.content) : null,
  };
}
