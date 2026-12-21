"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { normalize, validate, type Profile } from "@/data/profile";
import { owner, ownerSession, session, versions } from "../store";

export async function login(_: string, form: FormData) {
  const db = await session(true);
  const { data, error } = await db.auth.signInWithPassword({
    email: String(form.get("email")).trim(),
    password: String(form.get("password")),
  });
  if (error || !data.user || data.user.id !== owner) {
    if (data.session) await db.auth.signOut({ scope: "local" });
    return "Tidak bisa masuk. Periksa email dan kata sandi akun pemilik.";
  }
  redirect("/admin");
}

export async function logout() {
  const db = await session(true);
  await db.auth.signOut({ scope: "local" });
  redirect("/admin");
}

export async function change(action: "draft" | "publish" | "discard", input: Profile) {
  const db = await ownerSession(true);
  if (!db) return "Sesi tidak valid. Masuk kembali sebagai pemilik.";
  if (action === "discard") {
    const { error } = await db.from("portfolio").delete().eq("version", "draft");
    return error ? "Draf gagal dibuang. Coba lagi." : null;
  }
  if (Object.keys(validate(input)).length) return "Periksa kembali isian profil.";
  const content = normalize(input);
  if (action === "draft") {
    const { error } = await db.from("portfolio").upsert({ version: "draft", content });
    return error ? "Gagal menyimpan draf. Coba lagi." : null;
  }
  if (action !== "publish") return "Tindakan tidak dikenali.";
  const { draft } = await versions(db);
  if (!draft || JSON.stringify(draft) !== JSON.stringify(content)) {
    return "Draf berubah. Simpan dan periksa kembali sebelum terbit.";
  }
  const { error } = await db.from("portfolio").upsert({ version: "published", content });
  if (error) return "Gagal menerbitkan profil. Coba lagi.";
  updateTag("profile");
  revalidatePath("/");
  return null;
}
