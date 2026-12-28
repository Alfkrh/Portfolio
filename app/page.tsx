import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { getPublished } from "./store";
import { CopyEmail, Header, Reveal } from "./controls";
import { Hero, About } from "./profile-sections";

const email = "aliffikri2312@gmail.com";

function Card({ project }: { project: Project }) {
  return <article className="card">
    <Image src={project.image} alt={project.alt} width={800} height={480} unoptimized/>
    <div className="flex flex-1 flex-col items-start p-6">
      <p className="text-accent text-sm font-medium">{project.field}</p>
      <h3 className="mt-2 mb-2">{project.title}</h3>
      <p className="text-muted text-sm mb-4">{project.role}</p>
      <Link href={"/proyek/" + project.slug} className="text-link mt-auto">
        Lihat Detail<span className="sr-only"> {project.title}</span><ArrowUpRight aria-hidden size={18}/>
      </Link>
    </div>
  </article>;
}

export async function generateMetadata() {
  const { name, intro } = await getPublished();
  return { title: name, description: intro };
}

export default async function Home() {
  const profile = await getPublished();
  return <>
    <a className="skip" href="#proyek">Lewati ke proyek</a>
    <Header name={profile.name}/>
    <main>
      <Reveal/>
      <Hero profile={profile}/>
      <section id="proyek" className="wrap block-section">
        <div className="section-title"><h2>Proyek Pilihan</h2></div>
        {projects.length ? <div className="grid md:grid-cols-2 gap-6">
          {projects.map(project => <Card key={project.slug} project={project}/>)}
        </div> : <p>Belum ada proyek yang diterbitkan.</p>}
      </section>
      <About profile={profile}/>
      <section id="pengalaman" className="wrap block-section split">
        <h2>Pengalaman Magang</h2>
        <div>
          <p className="text-accent text-sm mb-3">Agustus hingga November 2026</p>
          <h3>Web Development Intern</h3>
          <p className="mt-1">BAPPERIDA Kabupaten Bogor</p>
          <p className="body-copy">Saya merancang antarmuka, mengelola basis data, dan menguji fitur presensi peserta PKL dan magang.</p>
        </div>
      </section>
      <section id="organisasi" className="wrap block-section split">
        <h2>Pengalaman Organisasi</h2>
        <div>
          <h3>Himpunan Sistem Informasi</h3>
          <p className="mt-1">Universitas Nusa Mandiri</p>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-accent text-sm mb-1">Periode pertama</dt>
              <dd>Staf Departemen PSDM</dd>
            </div>
            <div>
              <dt className="text-accent text-sm mb-1">Periode kedua</dt>
              <dd>Staf Departemen Publikasi dan Dokumentasi (PUBDOK)</dd>
            </div>
          </dl>
          <p className="body-copy">Di PUBDOK, saya mendokumentasikan kegiatan himpunan dan menyunting video untuk Instagram.</p>
          <Link href="/proyek/video-himpunan" className="text-link mt-4">
            Lihat proyek video himpunan <ArrowUpRight size={18} aria-hidden/>
          </Link>
          <div className="mt-8 pt-8 border-t border-line">
            <h3>Ketua OSIS</h3>
            <p className="mt-1">SMK Bina Pendidikan 3</p>
          </div>
        </div>
      </section>
      <section id="kontak" className="wrap block-section split">
        <div><h2>Kontak</h2><p className="body-copy">Punya proyek atau peluang kerja untuk saya?</p></div>
        <div>
          <CopyEmail email={email}/>
          <div className="mt-10 flex gap-5 flex-wrap">
            <a className="btn primary" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`} target="_blank" rel="noopener noreferrer">
              <Mail size={18} aria-hidden/> Kirim Email
            </a>
            <a className="text-link" href={"mailto:" + email}>Buka aplikasi email <ArrowUpRight size={16} aria-hidden/></a>
            <a className="text-link" href="https://github.com/Alfkrh">GitHub <ArrowUpRight size={16} aria-hidden/></a>
            <a className="text-link" href="https://www.linkedin.com/in/alif-fikri-hendriawan-68a16a33a/">LinkedIn <ArrowUpRight size={16} aria-hidden/></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="wrap flex justify-between items-center gap-6 py-7 text-sm text-muted">
      <span>{profile.name}</span><a className="text-link" href="#beranda">Ke atas <ArrowUp size={17} aria-hidden/></a>
    </footer>
  </>;
}
