import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[calc(100vh-72px)] px-6 text-center">
      <div className="mb-6 w-24 h-24 rounded-full bg-blue-500/20 border-2 border-blue-400 flex items-center justify-center text-4xl font-bold text-blue-300">
        W
      </div>

      <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">
        Halo, Perkenalkan Saya
      </p>
      <h1 className="text-4xl md:text-6xl font-extrabold mb-3 bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
        Wisdom Wahyu Aji
      </h1>

      <div className="flex items-center gap-2 mb-2">
        <span className="px-4 py-1 rounded-full bg-blue-600/30 border border-blue-400/50 text-blue-300 text-sm font-semibold tracking-wide">
          Portfolio
        </span>
        <span className="text-slate-500">•</span>
        <span className="px-4 py-1 rounded-full bg-slate-700/50 border border-slate-500/50 text-slate-300 text-sm font-semibold tracking-wide">
          Network Engineer
        </span>
      </div>

      <div className="flex items-center gap-2 mb-6 text-slate-400 text-sm">
        <span className="w-2 h-2 rounded-full bg-blue-400 inline-block"></span>
        Mahasiswa Teknik Informatika &mdash; Politeknik Negeri Semarang
      </div>

      <p className="max-w-2xl text-slate-300 text-base md:text-lg leading-relaxed mb-10">
        Saya adalah mahasiswa{" "}
        <span className="text-blue-300 font-semibold">Teknik Informatika</span>{" "}
        di{" "}
        <span className="text-blue-300 font-semibold">
          Politeknik Negeri Semarang (Polines)
        </span>{" "}
        yang memiliki ketertarikan dan fokus mendalam di bidang{" "}
        <span className="text-blue-300 font-semibold">
          Jaringan Komputer (Network)
        </span>
        . Saya aktif mempelajari dan mempraktikkan teknologi jaringan mulai dari
        konfigurasi router &amp; switch, manajemen infrastruktur jaringan, hingga
        keamanan jaringan. Dengan semangat belajar yang tinggi, saya terus
        mengembangkan kompetensi untuk menjadi seorang Network Engineer yang andal.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/skills"
          className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 transition-colors font-semibold text-white shadow-lg shadow-blue-900/40"
        >
          Lihat Skills Saya →
        </Link>
        <a
          href="mailto:wisdom@example.com"
          className="px-8 py-3 rounded-full border border-white/20 hover:border-blue-400 hover:text-blue-300 transition-colors font-semibold text-slate-300"
        >
          Hubungi Saya
        </a>
      </div>

      {/* Stats */}
      <div className="mt-16 grid grid-cols-3 gap-8 text-center">
        <div>
          <p className="text-3xl font-bold text-blue-300">3+</p>
          <p className="text-slate-400 text-sm mt-1">Tahun Belajar Network</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-blue-300">5+</p>
          <p className="text-slate-400 text-sm mt-1">Teknologi Dikuasai</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-blue-300">10+</p>
          <p className="text-slate-400 text-sm mt-1">Proyek &amp; Lab</p>
        </div>
      </div>
    </main>
  );
}
