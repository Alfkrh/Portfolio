import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { ArrowLeft } from "lucide-react";
import { configured, ownerSession, versions } from "../store";
import { Editor, Login } from "./editor";
import "./admin.css";

export const metadata = { title: "Dashboard pemilik", robots: { index: false } };

async function Panel() {
  if (!configured) return <p role="status">Login pemilik belum aktif. Konfigurasikan Supabase sesuai README untuk membuka editor.</p>;
  await io();
  const db = await ownerSession();
  if (!db) return <Login/>;
  const data = await versions(db);
  return <Editor {...data}/>;
}

export default function Admin() {
  return <main className="admin wrap py-10">
    <Link className="text-link" href="/"><ArrowLeft size={18} aria-hidden/> Beranda</Link>
    <h1 className="my-8">Dashboard pemilik</h1>
    <Suspense fallback={<p role="status">Memeriksa akses…</p>}><Panel/></Suspense>
  </main>;
}
