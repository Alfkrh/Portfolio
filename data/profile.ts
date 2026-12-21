export type Skill = { name: string; category: string };
export type Profile = { name: string; intro: string; bio: string; skills: Skill[] };

export const initialProfile: Profile = {
  name: "Alif Fikri Hendriawan",
  intro: "Saya mengembangkan website, merancang antarmuka, dan menyunting video. Di sini kamu bisa melihat proses kerja saya, dari sketsa tampilan hingga hasil akhir.",
  bio: "Saya mahasiswa Sistem Informasi di Universitas Nusa Mandiri. Saat magang di BAPPERIDA Kabupaten Bogor, saya mengerjakan website presensi dari tampilan sampai penyimpanan data. Di luar pengembangan web, saya juga menyunting video dan mendokumentasikan kegiatan himpunan.",
  skills: [
    { category: "Pengembangan web", name: "HTML" },
    { category: "Pengembangan web", name: "CSS" },
    { category: "Pengembangan web", name: "SQL" },
    { category: "Desain", name: "Desain antarmuka" },
    { category: "Desain", name: "Desain web" },
    { category: "Video", name: "Penyuntingan video" },
    { category: "Video", name: "Dokumentasi" },
  ],
};

export const limits = { name: 64, intro: 300, bio: 1200 };
export function validate(profile: Profile) {
  const errors: Record<string, string> = {};
  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    if (!profile[key]?.trim()) errors[key] = "Kolom ini wajib diisi.";
    else if (profile[key].length > limits[key]) errors[key] = "Teks terlalu panjang.";
  }
  const seen = new Set<string>();
  profile.skills.forEach(({ name, category }, i) => {
    const key = JSON.stringify([category?.trim(), name?.trim()]).toLowerCase();
    if (!name?.trim() || !category?.trim()) errors[i] = "Isi nama dan kategori.";
    else if (name.length > 60 || category.length > 60) errors[i] = "Maksimal 60 karakter per kolom.";
    else if (seen.has(key)) errors[i] = "Keahlian ini sudah ada dalam kategori yang sama.";
    seen.add(key);
  });
  return errors;
}

export function normalize(profile: Profile): Profile {
  return {
    name: profile.name.trim(), intro: profile.intro.trim(), bio: profile.bio.trim(),
    skills: profile.skills.map(({ name, category }) => ({ name: name.trim(), category: category.trim() })),
  };
}
