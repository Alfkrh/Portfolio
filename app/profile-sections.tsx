import Image from "next/image";
import { ArrowDown, CodeXml, Download, Film, PenTool } from "lucide-react";
import type { Profile } from "@/data/profile";

export function Hero({ profile }: { profile: Profile }) {
  const parts = profile.name.trim().split(/\s+/);
  const last = parts.pop();
  return (
    <section id="beranda" className="hero">
      <div className="wrap hero-inner">
        <div className="relative z-10">
          <p className="greeting">Halo, saya</p>
          <h1>{parts.length > 0 && <>{parts.join(" ")}<br/></>}{last}<span className="text-accent">.</span></h1>
          <p className="roles"><span>Web Developer</span><i/><span>UI/UX Designer</span><i/><span>Video Editor</span></p>
          <p className="intro">{profile.intro}</p>
          <div className="actions flex flex-wrap gap-4">
            <a className="btn primary" href="#proyek">Lihat Proyek <ArrowDown size={19} aria-hidden/></a>
            <a className="btn" href="/cv-alif-fikri-hendriawan.pdf" download> <Download size={18} aria-hidden/>Unduh CV</a>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="orbit"/><div className="orbit second"/>
          <Image src="/simpul.webp" alt="" width={1200} height={1200} unoptimized fetchPriority="high" loading="eager"/>
          <span><CodeXml/></span><span><PenTool/></span><span><Film/></span>
        </div>
      </div>
    </section>
  );
}

export function About({ profile }: { profile: Profile }) {
  const groups = new Map<string, string[]>();
  for (const skill of profile.skills) {
    const key = skill.category.toLowerCase();
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(skill.name);
  }
  return <section id="tentang" className="wrap block-section split">
    <div><h2>Tentang Saya</h2><p className="body-copy">{profile.bio}</p></div>
    <div>
      <h3 className="mb-5">Keahlian</h3>
      {!groups.size && <p>Belum ada keahlian yang ditampilkan.</p>}
      <dl>{Array.from(groups, ([key, names]) => <div className="skill" key={key}>
        <dt>{profile.skills.find(s => s.category.toLowerCase() === key)?.category}</dt>
        <dd>{names.join(" · ")}</dd>
      </div>)}</dl>
    </div>
  </section>;
}
