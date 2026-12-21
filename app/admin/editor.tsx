"use client";

import { useActionState, useEffect, useState, useRef } from "react";
import { ArrowUp, ArrowDown, Trash2 } from "lucide-react";
import { limits, normalize, validate, type Profile } from "@/data/profile";
import { Hero, About } from "../profile-sections";
import { change, login, logout } from "./actions";

export function Login() {
  const [error, submit, pending] = useActionState(login, "");
  return <form className="grid gap-5 max-w-sm" action={submit}>
    <label>Email pemilik<input required type="email" name="email" autoComplete="username"/></label>
    <label>Kata sandi<input required type="password" name="password" autoComplete="current-password"/></label>
    {error && <p role="alert">{error}</p>}
    <button className="btn primary" disabled={pending}>{pending ? "Memeriksa…" : "Masuk"}</button>
  </form>;
}

function Preview({ profile }: { profile: Profile }) {
  const [width, setWidth] = useState(360);
  const frame = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(360);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);
  return <div className="my-8" ref={frame}>
    <h2>Pratinjau</h2>
    <div className="flex gap-3 my-5">
      {[360, 1440].map(w => <button key={w} className="btn" aria-pressed={width === w}
        onClick={() => setWidth(w)}>{w === 360 ? "Ponsel" : "Desktop"}</button>)}
    </div>
    <div className="preview" style={{ width, zoom: Math.min(1, available / width) }} inert>
      <Hero profile={profile}/><About profile={profile}/>
    </div>
  </div>;
}

type Task = Parameters<typeof change>[0];

export function Editor({ published, draft }: { published: Profile; draft: Profile | null }) {
  const [live, setLive] = useState(published);
  const [saved, setSaved] = useState(draft);
  const [profile, setProfile] = useState(draft ?? published);
  const [status, setStatus] = useState("");
  const [preview, setPreview] = useState(false);
  const [pending, setPending] = useState<Task | null>(null);
  const errors = validate(profile);
  const invalid = Object.keys(errors).length > 0;
  const dirty = JSON.stringify(profile) !== JSON.stringify(saved ?? live);
  const { skills } = profile;

  function edit(values: Partial<Profile>) {
    setProfile({ ...profile, ...values });
    setStatus("");
    setPreview(false);
  }

  function move(i: number, offset: number) {
    const next = [...skills];
    next.splice(i + offset, 0, ...next.splice(i, 1));
    edit({ skills: next });
  }

  async function submit(action: Task) {
    if (action === "discard" && !confirm("Buang draf dan kembali ke versi terbit?")) return;
    setPending(action);
    setStatus("");
    try {
      const error = await change(action, profile);
      if (error) { setStatus(error); return; }
      const next = action === "discard" ? live : normalize(profile);
      setProfile(next);
      setSaved(action === "discard" ? null : next);
      setPreview(false);
      if (action === "publish") setLive(next);
      setStatus({ draft: "Draf tersimpan.", publish: "Profil berhasil diterbitkan.", discard: "Draf dibuang." }[action]);
    } catch {
      setStatus("Koneksi gagal. Isian masih tersedia. Periksa jaringan dan coba lagi.");
    } finally {
      setPending(null);
    }
  }

  return <>
    <form action={logout} onSubmit={e => {
      if (dirty && !confirm("Keluar tanpa menyimpan perubahan?")) e.preventDefault();
    }}><button className="btn" disabled={!!pending}>Keluar</button></form>
    <fieldset disabled={!!pending} className="min-w-0">
      <legend className="sr-only">Editor profil</legend>
      <h2 className="my-6">About Me</h2>
      <div className="grid gap-5">
        {(["name", "intro", "bio"] as const).map(key => {
          const props = {
            value: profile[key], required: true, maxLength: limits[key],
            "aria-invalid": Boolean(errors[key]), "aria-describedby": key + "-error",
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => edit({ [key]: e.target.value }),
          };
          return <label key={key}>
            {{ name: "Nama tampilan", intro: "Deskripsi beranda", bio: "Bio" }[key]}
            {key === "name" ? <input {...props}/> : <textarea rows={4} {...props}/>}
            <small id={key + "-error"}>{errors[key]}</small>
          </label>;
        })}
      </div>
      <h2 className="mt-10 mb-6">Skills</h2>
      <p className="text-muted">Urutan kategori mengikuti kemunculan pertama. Keahlian dalam kategori yang sama tampil berurutan.</p>
      {skills.length === 0 && <p>Belum ada keahlian.</p>}
      {skills.map((skill, i) => <div key={i} className="skill-row">
        {(["name", "category"] as const).map(key => <label key={key}>
          {key === "name" ? "Keahlian" : "Kategori"}
          <input value={skill[key]} required maxLength={60} aria-describedby={"error-" + i}
            onChange={e => edit({ skills: skills.map((s, j) => i === j ? { ...s, [key]: e.target.value } : s) })}/>
        </label>)}
        <div className="flex gap-2">
          <button className="btn" disabled={!i} aria-label={"Naikkan " + skill.name} onClick={() => move(i, -1)}><ArrowUp aria-hidden/></button>
          <button className="btn" disabled={i === skills.length - 1} aria-label={"Turunkan " + skill.name} onClick={() => move(i, 1)}><ArrowDown aria-hidden/></button>
          <button className="btn" aria-label={"Hapus " + skill.name} onClick={() => {
            if (confirm("Hapus keahlian ini dari draf?")) edit({ skills: skills.filter((_, j) => i !== j) });
          }}><Trash2 aria-hidden/></button>
        </div>
        <small className="col-span-full" id={"error-" + i}>{errors[i]}</small>
      </div>)}
      <button className="btn my-5" onClick={() => edit({ skills: [...skills, { name: "", category: "" }] })}>Tambah Keahlian</button>
      <div className="flex flex-wrap gap-3">
        <button className="btn" onClick={() => submit("discard")} disabled={!saved && !dirty}>Buang Draf</button>
        <button className="btn" onClick={() => submit("draft")} disabled={invalid}>Simpan Draf</button>
        <button className="btn" aria-expanded={preview} disabled={invalid} onClick={() => setPreview(!preview)}>Pratinjau</button>
      </div>
      {preview && <Preview profile={profile}/>}
      {preview && (!saved || dirty) && <p>Simpan draf dan buka pratinjau lagi untuk menerbitkan.</p>}
      {preview && saved && !dirty && <button className="btn primary" onClick={() => submit("publish")}>Terbitkan</button>}
    </fieldset>
    <p className="my-4" role="status">{pending ? "Memproses…" : status}</p>
    <a className="text-link text-accent" href="/" target="_blank" rel="noopener">Lihat Website<span className="sr-only"> di tab baru</span></a>
  </>;
}
