import Link from "next/link";
import { notFound } from "next/navigation";

const posts: Record<string, { title: string; date: string; content: string }> = {
  "belajar-cisco": {
    title: "Belajar Cisco dari Nol",
    date: "10 Maret 2026",
    content: `Cisco adalah salah satu vendor perangkat jaringan terbesar di dunia.
Untuk memulai belajar Cisco, kamu perlu memahami dasar-dasar jaringan terlebih dahulu
seperti model OSI, TCP/IP, IP addressing, dan subnetting.

Langkah awal yang bisa kamu lakukan:
1. Install Cisco Packet Tracer untuk simulasi jaringan
2. Pelajari perintah dasar Cisco IOS (show, ping, enable, configure terminal)
3. Coba konfigurasi IP address pada interface router
4. Latihan konfigurasi VLAN pada switch
5. Pelajari routing statis dan dinamis (OSPF, EIGRP)`,
  },
  "pengenalan-vlan": {
    title: "Pengenalan VLAN di Jaringan",
    date: "8 Maret 2026",
    content: `VLAN (Virtual Local Area Network) adalah teknologi yang memungkinkan
kita membagi satu jaringan fisik menjadi beberapa jaringan logis yang terpisah.

Manfaat VLAN:
- Meningkatkan keamanan jaringan dengan memisahkan segmen
- Mengurangi broadcast domain
- Memudahkan manajemen jaringan

Cara konfigurasi VLAN di Cisco Switch:
1. Buat VLAN: vlan [id]
2. Beri nama: name [nama]
3. Assign port ke VLAN: switchport access vlan [id]
4. Konfigurasi trunk port untuk antar-switch`,
  },
  "linux-server-dasar": {
    title: "Linux Server untuk Pemula",
    date: "5 Maret 2026",
    content: `Linux adalah sistem operasi open-source yang banyak digunakan sebagai server.
Distro populer untuk server antara lain Ubuntu Server, Debian, dan CentOS.

Perintah dasar yang wajib dikuasai:
- ls, cd, mkdir, rm — navigasi dan manajemen file
- apt install / yum install — instalasi paket
- systemctl start/stop/status — manajemen service
- ip addr, ip route — konfigurasi jaringan
- nano / vim — text editor CLI

Tips belajar Linux: gunakan VirtualBox atau WSL untuk latihan di laptop kamu.`,
  },
};

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) notFound();

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-slate-500 text-xs mb-3">{post.date}</p>
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent mb-8">
        {post.title}
      </h1>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
        {post.content.split("\n\n").map((paragraph, i) => (
          <p key={i} className="text-slate-300 leading-relaxed mb-4 whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/blog"
          className="inline-block px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 transition-colors font-semibold text-white shadow-lg shadow-blue-900/40"
        >
          ← Kembali ke Blog
        </Link>
      </div>
    </main>
  );
}
