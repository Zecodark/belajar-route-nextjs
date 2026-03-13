import Link from "next/link";

const skills = [
  {
    category: "Network Infrastructure",
    icon: "🌐",
    color: "from-blue-600 to-blue-800",
    border: "border-blue-500/40",
    items: [
      {
        name: "Cisco",
        level: 85,
        desc: "Konfigurasi router & switch Cisco, VLAN, OSPF, EIGRP, ACL, dan troubleshooting jaringan menggunakan Cisco IOS.",
      },
      {
        name: "MikroTik",
        level: 80,
        desc: "Manajemen RouterOS, firewall rules, bandwidth management, hotspot, VPN (PPTP/L2TP), dan konfigurasi DHCP/DNS.",
      },
    ],
  },
  {
    category: "Operating System",
    icon: "🖥️",
    color: "from-green-600 to-green-800",
    border: "border-green-500/40",
    items: [
      {
        name: "Linux",
        level: 78,
        desc: "Administrasi server Linux (Ubuntu/Debian/CentOS), shell scripting, manajemen user, service, dan konfigurasi jaringan via CLI.",
      },
      {
        name: "Windows Server",
        level: 65,
        desc: "Instalasi dan konfigurasi Active Directory, DNS, DHCP, dan file sharing pada Windows Server.",
      },
    ],
  },
  {
    category: "Network Security & Protocol",
    icon: "🔐",
    color: "from-purple-600 to-purple-800",
    border: "border-purple-500/40",
    items: [
      {
        name: "Firewall & Security",
        level: 72,
        desc: "Konfigurasi firewall, network filtering, IDS/IPS dasar, dan penerapan kebijakan keamanan jaringan.",
      },
      {
        name: "VPN & Tunneling",
        level: 70,
        desc: "Implementasi VPN site-to-site, remote access VPN, GRE tunnel, dan IPSec pada perangkat jaringan.",
      },
    ],
  },
  {
    category: "Tools & Monitoring",
    icon: "🛠️",
    color: "from-orange-600 to-orange-800",
    border: "border-orange-500/40",
    items: [
      {
        name: "Wireshark",
        level: 75,
        desc: "Analisis packet capture, troubleshooting protokol jaringan, dan monitoring traffic secara real-time.",
      },
      {
        name: "GNS3 / Packet Tracer",
        level: 88,
        desc: "Simulasi dan emulasi topologi jaringan kompleks menggunakan GNS3 dan Cisco Packet Tracer.",
      },
    ],
  },
];

export default function SkillsPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Kemampuan Teknis
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
          Skills &amp; Teknologi
        </h1>
        <p className="text-slate-400 text-base max-w-xl mx-auto">
          Kumpulan teknologi dan tools yang saya pelajari dan praktikkan selama
          menempuh pendidikan di Teknik Informatika Polines dengan fokus di
          bidang jaringan komputer.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="space-y-10">
        {skills.map((group) => (
          <div key={group.category}>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">{group.icon}</span>
              <h2 className="text-xl font-bold text-white">{group.category}</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {group.items.map((skill) => (
                <div
                  key={skill.name}
                  className={`rounded-2xl bg-white/5 border ${group.border} p-6 hover:bg-white/10 transition-colors`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg text-white">{skill.name}</h3>
                    <span className="text-blue-300 font-semibold text-sm">
                      {skill.level}%
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full bg-white/10 rounded-full h-2 mb-4">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${group.color}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/"
          className="inline-block px-8 py-3 rounded-full border border-white/20 hover:border-blue-400 hover:text-blue-300 transition-colors font-semibold text-slate-300 text-center"
        >
          ← Kembali ke Beranda
        </Link>
        <Link
          href="/profile"
          className="inline-block px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 transition-colors font-semibold text-white shadow-lg shadow-blue-900/40 text-center"
        >
          Lihat Profile →
        </Link>
      </div>
    </main>
  );
}
