"use client";

import { useEffect, useRef, useState } from "react";
import { CodeXml, Copy, Mail, Menu, X } from "lucide-react";
import { animate, inView } from "motion";

const links = { beranda: "Beranda", proyek: "Proyek", tentang: "Tentang Saya", pengalaman: "Pengalaman", kontak: "Kontak" };

export function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Object.keys(links).map(id => document.getElementById(id));
    function update() {
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      const current = sections.filter(s => s && s.getBoundingClientRect().top <= innerHeight * .32).pop();
      const requested = location.hash.slice(1);
      const target = sections.find(s => s?.id === requested);
      const aligned = target && target.getBoundingClientRect().top >= 70 && target.getBoundingClientRect().top < innerHeight;
      setActive(bottom ? (aligned ? requested : "kontak") : current?.id || "beranda");
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  return (
    <header onKeyDown={event => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <div className="wrap bar">
        <a className="brand" href="#beranda" onClick={() => setOpen(false)}>
          <CodeXml aria-hidden size={32} strokeWidth={2.5}/><span>{name.split(" ")[0]}<b>.</b></span>
        </a>
        <button ref={toggle} className="toggle" aria-expanded={open} aria-controls="menu"
          onClick={() => setOpen(!open)} aria-label={open ? "Tutup menu" : "Buka menu"}>
          {open ? <X aria-hidden/> : <Menu aria-hidden/>}
        </button>
        <nav id="menu" aria-label="Navigasi utama" className={open ? "expanded" : ""}>
          {Object.entries(links).map(([id, label]) =>
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {id === "kontak" && <Mail size={17} aria-hidden/>}{label}
            </a>)}
        </nav>
      </div>
    </header>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  return <div className="relative">
    <button className="inline-flex items-center gap-3 min-h-11 hover:underline" onClick={async () => {
      try { await navigator.clipboard.writeText(email); setMessage("Email disalin."); }
      catch { setMessage("Pilih dan salin alamat secara manual."); }
    }} aria-label={"Salin email " + email}>{email}<Copy size={17} aria-hidden/></button>
    <span role="status" className="absolute left-0 top-full text-sm text-accent">{message}</span>
  </div>;
}

export function Reveal() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) return;
    return inView("main > section", element => {
      if (!media.matches) {
        animate(element, { opacity: [.72, 1], y: [12, 0] }, { duration: .3, ease: "easeOut" });
      }
    });
  }, []);
  return null;
}
