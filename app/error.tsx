"use client";

export default function ErrorPage() {
  return <main className="wrap py-24"><h1>Halaman gagal dimuat</h1>
    <button className="btn mt-8" onClick={() => location.reload()}>Coba lagi</button>
  </main>;
}
