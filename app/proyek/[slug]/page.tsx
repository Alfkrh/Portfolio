import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";

export const instant = true;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: PageProps<"/proyek/[slug]">["params"]) {
  const { slug } = await params;
  return projects.find(p => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/proyek/[slug]">) {
  const project = await findProject(params);
  return { title: project.title, description: project.summary };
}

export default function Detail({ params }: PageProps<"/proyek/[slug]">) {
  return <main className="wrap detail py-10">
    <Link className="text-link" href="/#proyek"><ArrowLeft size={18} aria-hidden/> Kembali ke Proyek</Link>
    <Suspense fallback={<p role="status" className="mt-12 text-muted">Memuat detail proyek…</p>}>
      <ProjectContent params={params}/>
    </Suspense>
  </main>;
}

async function ProjectContent({ params }: Pick<PageProps<"/proyek/[slug]">, "params">) {
  const p = await findProject(params);
  return <>
    <p className="text-accent mt-12">{p.field} · {p.status}</p>
    <h1>{p.title}</h1>
    <p className="body-copy">{p.summary}</p>
    {p.videos?.length ? <section className="mt-8">
      <h2>Tonton di Instagram</h2>
      <ol className="mt-4 grid gap-x-8 sm:grid-cols-2">
        {p.videos.map((url, index) => (
          <li key={url} className="border-b border-line">
            <a href={url} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between py-4 text-accent hover:underline">
              Video {String(index + 1).padStart(2, "0")}
              <span className="sr-only"> di Instagram (tab baru)</span>
              <ExternalLink size={18} aria-hidden/>
            </a>
          </li>
        ))}
      </ol>
    </section> : null}
    <figure className="my-10">
      <Image className="rounded-2xl w-full" src={p.image} alt={p.alt} width={800} height={480} loading="eager" fetchPriority="high" unoptimized/>
      <figcaption className="text-muted text-sm mt-3">
        {p.screenshots ? p.alt : p.figma ? `Cuplikan desain ${p.title} di Figma` : `Ilustrasi contoh untuk ${p.title}`}
      </figcaption>
    </figure>
    {Object.entries({ "Masalah": p.problem, "Peran saya": p.role, "Proses": p.process,
      "Alat": p.tools.join(", "), "Hasil": p.result }).map(([title, text]) => text &&
        <div className="py-6 border-t border-line" key={title}><h2>{title}</h2><p className="body-copy">{text}</p></div>)}
    {p.screenshots && <section className="border-t border-line py-6">
      <h2 className="mb-4">{p.figma ? "Tampilan desain" : "Tampilan aplikasi"}</h2>
      {p.screenshots.map(({ src, label, width, height }) =>
        <details key={src} className="border-b border-line">
          <summary className="cursor-pointer py-4 text-accent">{label}</summary>
          <a href={src} className="block mx-auto mb-5 w-fit" aria-label={`Buka gambar penuh untuk ${label}`}>
            <Image src={src} alt={label} width={width} height={height} className="rounded-xl" unoptimized/>
          </a>
        </details>)}
    </section>}
    <div className="flex gap-4 flex-wrap">
      {Object.entries({ "Lihat desain di Figma": p.figma, Demo: p.demo, Repositori: p.repository }).map(([label, url]) =>
        url?.trim() && <a className="btn" key={label} href={url}>{label}<ExternalLink size={18} aria-hidden/></a>)}
    </div>
  </>;
}
