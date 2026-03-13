import Link from "next/link";

export default function Profile() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="w-24 h-24 rounded-full bg-blue-500/20 border-2 border-blue-400 flex items-center justify-center text-4xl font-bold text-blue-300 mb-5">
          W
        </div>
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent mb-2">
          Wisdom Wahyu Aji
        </h1>
        <div className="flex items-center gap-2">
          <span className="px-4 py-1 rounded-full bg-blue-600/30 border border-blue-400/50 text-blue-300 text-sm font-semibold">
            Portfolio
          </span>
          <span className="text-slate-500">•</span>
          <span className="px-4 py-1 rounded-full bg-slate-700/50 border border-slate-500/50 text-slate-300 text-sm font-semibold">
            Network Engineer
          </span>
        </div>
      </div>

      {/* Data Diri */}
      <section className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
        <h2 className="text-xl font-bold text-blue-300 mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-blue-400 rounded-full inline-block"></span>
          Data Diri
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">
              Nama Lengkap
            </p>
            <p className="text-white font-semibold text-lg">Wisdom Wahyu Aji</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">
              NIM
            </p>
            <p className="text-white font-semibold text-lg">3.34.24.0.25</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">
              Program Studi
            </p>
            <p className="text-white font-semibold text-lg">
              D3 Teknik Informatika
            </p>
          </div>
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">
              Institusi
            </p>
            <p className="text-white font-semibold text-lg">
              Politeknik Negeri Semarang
            </p>
          </div>
        </div>
      </section>

      {/* Minat & Bidang */}
      <section className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
        <h2 className="text-xl font-bold text-blue-300 mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-blue-400 rounded-full inline-block"></span>
          Minat &amp; Bidang Keahlian
        </h2>
        <p className="text-slate-300 text-base leading-relaxed mb-4">
          Saya memiliki ketertarikan yang kuat di bidang{" "}
          <span className="text-blue-300 font-semibold">
            Jaringan Komputer (Computer Networking)
          </span>{" "}
          dan bercita-cita untuk menjadi seorang{" "}
          <span className="text-blue-300 font-semibold">Network Engineer</span>{" "}
          yang profesional.
        </p>
        <p className="text-slate-300 text-base leading-relaxed mb-4">
          Ketertarikan ini mendorong saya untuk aktif mempelajari berbagai aspek
          jaringan, mulai dari perancangan dan konfigurasi infrastruktur jaringan,
          manajemen perangkat seperti router dan switch, hingga penerapan
          protokol-protokol jaringan modern seperti{" "}
          <span className="text-blue-300 font-semibold">OSPF, BGP, dan VLAN</span>.
        </p>
        <p className="text-slate-300 text-base leading-relaxed">
          Saya juga menaruh perhatian besar pada bidang{" "}
          <span className="text-blue-300 font-semibold">Network Security</span>,
          termasuk konsep firewall, VPN, dan monitoring jaringan.
        </p>

        {/* Tag minat */}
        <div className="flex flex-wrap gap-2 mt-6">
          {[
            "Network Engineering",
            "Cisco Networking",
            "Router & Switch",
            "VLAN",
            "OSPF / BGP",
            "Network Security",
            "Firewall",
            "VPN",
            "Linux Server",
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Back Button */}
      <div className="text-center">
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
