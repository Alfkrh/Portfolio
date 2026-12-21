import Link from "next/link";

export default function NotFound() {
  return <main className="wrap py-24"><h1>Halaman tidak ditemukan</h1>
    <Link className="btn primary mt-8" href="/">Kembali ke Beranda</Link>
  </main>;
}
