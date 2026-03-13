import Link from "next/link";

const posts = [
  {
    slug: "belajar-cisco",
    title: "Belajar Cisco dari Nol",
    date: "10 Maret 2026",
    desc: "Panduan dasar konfigurasi router dan switch Cisco menggunakan Cisco IOS.",
  },
  {
    slug: "pengenalan-vlan",
    title: "Pengenalan VLAN di Jaringan",
    date: "8 Maret 2026",
    desc: "Memahami konsep VLAN, manfaatnya, dan cara konfigurasi di perangkat Cisco.",
  },
  {
    slug: "linux-server-dasar",
    title: "Linux Server untuk Pemula",
    date: "5 Maret 2026",
    desc: "Pengenalan administrasi server Linux: manajemen user, service, dan jaringan via CLI.",
  },
];

export default function BlogPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Tulisan & Catatan
        </p>
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
          Blog
        </h1>
      </div>

      <div className="space-y-5">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
          >
            <p className="text-slate-500 text-xs mb-2">{post.date}</p>
            <h2 className="text-lg font-bold text-white mb-1">{post.title}</h2>
            <p className="text-slate-400 text-sm">{post.desc}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/"
          className="inline-block px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 transition-colors font-semibold text-white shadow-lg shadow-blue-900/40"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
